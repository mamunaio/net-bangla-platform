import { randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { readContent, writeContent } from "./admin-content";
import type { Role } from "./roles";

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
  /** scrypt: salt and hash, both hex. */
  password: string;
  /** Set until the person replaces the password an administrator gave them. */
  temporary: boolean;
  /** Raised to end every open session of this person. */
  session: number;
  createdAt: string;
};

const derive = promisify(scrypt) as (password: string, salt: string, length: number) => Promise<Buffer>;

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + (await derive(password, salt, 64)).toString("hex");
}

// Compared when the account does not exist, so both cases take as long.
const unknownUser = "0".repeat(32) + ":" + "0".repeat(128);

export async function verifyPassword(password: string, stored = unknownUser) {
  const [salt, hash] = stored.split(":");
  return timingSafeEqual(await derive(password, salt, 64), Buffer.from(hash, "hex")) && stored !== unknownUser;
}

/** Four groups of five characters. Shown once to the administrator. */
export function temporaryPassword() {
  const letters = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(20);
  return [0, 5, 10, 15].map((start) => [...bytes.subarray(start, start + 5)].map((byte) => letters[byte % letters.length]).join("")).join("-");
}

export function listUsers() {
  return readContent<StoredUser[]>("users", []);
}

let queue: Promise<unknown> = Promise.resolve();

/** Applies one change at a time. The callback returns null to leave the list as it is. */
function changeUsers(update: (users: StoredUser[]) => StoredUser[] | null): Promise<boolean> {
  const next = queue.catch(() => {}).then(async () => {
    const users = update(await listUsers());
    if (users) await writeContent("users", users);
    return users !== null;
  });
  queue = next;
  return next;
}

export async function addUser(input: Pick<StoredUser, "name" | "email" | "role">, password: string) {
  const user: StoredUser = { ...input, id: randomUUID(), active: true, password: await hashPassword(password), temporary: true, session: 1, createdAt: new Date().toISOString() };
  return changeUsers((users) => (users.some((other) => other.email === user.email) ? null : [...users, user]));
}

export function updateUser(id: string, update: (user: StoredUser) => StoredUser) {
  return changeUsers((users) => (users.some((user) => user.id === id) ? users.map((user) => (user.id === id ? update(user) : user)) : null));
}
