/** What each permission allows. Pages and server actions check these, never the role name. */
export const permissions = {
  "leads.all": "See every lead",
  "leads.edit": "Change stage, follow-up date and notes",
  "leads.assign": "Assign leads to team members",
  "leads.reply": "Write and send email replies",
  settings: "Change AI and dashboard settings",
  team: "Add people and change their role",
} as const;
export type Permission = keyof typeof permissions;

export const roles = {
  admin: { label: "Administrator", can: ["leads.all", "leads.edit", "leads.assign", "leads.reply", "settings", "team"] },
  manager: { label: "Manager", can: ["leads.all", "leads.edit", "leads.assign", "leads.reply", "settings"] },
  agent: { label: "Agent", can: ["leads.edit", "leads.reply"] },
  viewer: { label: "Viewer", can: ["leads.all"] },
} as const satisfies Record<string, { label: string; can: readonly Permission[] }>;
export type Role = keyof typeof roles;

export type SessionUser = { id: string; name: string; email: string; role: Role; temporary: boolean };

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && Object.hasOwn(roles, value);
}

export function can(user: Pick<SessionUser, "role">, permission: Permission) {
  return (roles[user.role].can as readonly Permission[]).includes(permission);
}

export function canSeeLead(user: SessionUser, lead: { assigneeId?: string }) {
  return can(user, "leads.all") || lead.assigneeId === user.id;
}
