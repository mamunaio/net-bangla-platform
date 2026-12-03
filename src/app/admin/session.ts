import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export const cookieName = "nbl_admin";
export const sessionDuration = 8 * 60 * 60;

function signingKey() {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!password || password.length < 24 || !secret || secret.length < 32) return;
  return createHmac("sha256", secret).update(password).digest();
}

export function loginConfigured() {
  return Boolean(signingKey());
}

export function passwordMatches(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(signingKey() && expected && timingSafeEqual(
    createHash("sha256").update(input).digest(),
    createHash("sha256").update(expected).digest(),
  ));
}

export function sessionToken(expires: number) {
  const key = signingKey();
  if (!key) throw new Error("Admin authentication is unavailable");
  return expires + "." + createHmac("sha256", key).update(String(expires)).digest("hex");
}

export async function isAdmin() {
  await connection();
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !signingKey() || !/^\d{10}\.[0-9a-f]{64}$/.test(token)) return false;
  const expires = Number(token.split(".")[0]);
  return expires > Date.now() / 1000 &&
    timingSafeEqual(Buffer.from(token), Buffer.from(sessionToken(expires)));
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
