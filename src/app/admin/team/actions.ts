"use server";

import { revalidatePath } from "next/cache";
import { isRole } from "@/lib/roles";
import { addUser, hashPassword, listUsers, temporaryPassword, updateUser } from "@/lib/users";
import { requireUser } from "../session";

export type TeamResult = { error?: string; message?: string; password?: string } | null;

export async function createMember(_previous: TeamResult, data: FormData): Promise<TeamResult> {
  await requireUser("team");
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim().toLowerCase();
  const role = data.get("role");
  if (!name || name.length > 80 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !isRole(role)) {
    return { error: "Enter a name, a valid email address and a role." };
  }
  const password = temporaryPassword();
  if (!(await addUser({ name, email, role }, password))) return { error: "This email address already has an account." };
  revalidatePath("/admin/team");
  return { message: `${name} can now sign in with ${email}.`, password };
}

export async function changeMember(id: string, _previous: TeamResult, data: FormData): Promise<TeamResult> {
  const current = await requireUser("team");
  const person = (await listUsers()).find((user) => user.id === id);
  if (!person) return { error: "This account no longer exists." };
  if (person.id === current.id) return { error: "Another administrator must change your own account." };
  const task = data.get("task");
  if (task === "reset") {
    const password = temporaryPassword();
    const hash = await hashPassword(password);
    await updateUser(id, (user) => ({ ...user, password: hash, temporary: true, session: user.session + 1 }));
    revalidatePath("/admin/team");
    return { message: `New password for ${person.name}. The old one no longer works.`, password };
  }
  if (task === "active") {
    await updateUser(id, (user) => ({ ...user, active: !person.active, session: user.session + 1 }));
    revalidatePath("/admin/team");
    return { message: person.active ? `${person.name} can no longer sign in.` : `${person.name} can sign in again.` };
  }
  const role = data.get("role");
  if (task !== "role" || !isRole(role)) return { error: "Choose a role." };
  await updateUser(id, (user) => ({ ...user, role }));
  revalidatePath("/admin/team");
  return { message: `The role of ${person.name} has been saved.` };
}
