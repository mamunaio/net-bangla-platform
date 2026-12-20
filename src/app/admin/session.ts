import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { can, type Permission, type SessionUser } from "@/lib/roles";
import { listUsers, verifyPassword } from "@/lib/users";

const cookieName = "nbl_admin";
const sessionDuration = 8 * 60 * 60;
/** The account whose password is ADMIN_PASSWORD. It always works, so nobody is locked out. */
export const ownerId = "owner";
const ownerLogin = "admin";
const owner: SessionUser = { id: ownerId, name: "Main administrator", email: "", role: "admin", temporary: false };

function signingKey() {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!password || password.length < 24 || !secret || secret.length < 32) return;
  return createHmac("sha256", secret).update(password).digest();
}

export function loginConfigured() {
  return Boolean(signingKey());
}

function ownerPasswordMatches(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(signingKey() && expected && timingSafeEqual(
    createHash("sha256").update(input).digest(),
    createHash("sha256").update(expected).digest(),
  ));
}

/** Returns the account for a correct sign-in, otherwise null. */
export async function authenticate(login: string, password: string): Promise<{ id: string; session: number } | null> {
  if (!signingKey()) return null;
  if (login === ownerLogin) return ownerPasswordMatches(password) ? { id: ownerId, session: 0 } : null;
  const user = (await listUsers()).find(({ email }) => email === login);
  const matches = await verifyPassword(password, user?.password);
  return user && matches && user.active ? { id: user.id, session: user.session } : null;
}

function sign(value: string) {
  const key = signingKey();
  if (!key) throw new Error("Admin authentication is unavailable");
  return value + "." + createHmac("sha256", key).update(value).digest("hex");
}

export async function startSession({ id, session }: { id: string; session: number }) {
  const expires = Math.floor(Date.now() / 1000) + sessionDuration;
  (await cookies()).set(cookieName, sign([id, session, expires].join(".")), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
    maxAge: sessionDuration, path: "/admin",
  });
}

export async function endSession() {
  (await cookies()).set(cookieName, "", { path: "/admin", maxAge: 0 });
}

/** The signed-in person, read again for each request so role changes apply at once. */
export const currentUser = cache(async (): Promise<SessionUser | null> => {
  await connection();
  const token = (await cookies()).get(cookieName)?.value;
  const match = token ? /^(owner|[0-9a-f-]{36})\.(\d{1,9})\.(\d{10})\.[0-9a-f]{64}$/.exec(token) : null;
  if (!token || !match || !signingKey()) return null;
  const [, id, session, expires] = match;
  if (Number(expires) <= Date.now() / 1000) return null;
  if (!timingSafeEqual(Buffer.from(token), Buffer.from(sign([id, session, expires].join("."))))) return null;
  if (id === ownerId) return owner;
  const user = (await listUsers()).find((item) => item.id === id);
  if (!user?.active || user.session !== Number(session)) return null;
  return { id: user.id, name: user.name, email: user.email, role: user.role, temporary: user.temporary };
});

/** Guards every admin page and action. A page the role may not open looks like it does not exist. */
export async function requireUser(permission?: Permission) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  if (user.temporary) redirect("/admin/account");
  if (permission && !can(user, permission)) notFound();
  return user;
}
