"use client";

import { useActionState } from "react";
import { roles, type Role } from "@/lib/roles";
import { changeMember, createMember, type TeamResult } from "./actions";

function RoleSelect({ value }: { value: Role }) {
  return <label>Role<select name="role" defaultValue={value} key={value}>{Object.entries(roles).map(([key, role]) => <option key={key} value={key}>{role.label}</option>)}</select></label>;
}

function Result({ result }: { result: TeamResult }) {
  if (!result) return null;
  if (result.error) return <p className="admin-form-alert" role="alert">{result.error}</p>;
  return (
    <div className="admin-form-ok" role="status">
      <p>{result.message}</p>
      {result.password && <p>Temporary password: <code>{result.password}</code><br />Copy it now, it is shown only once. They will choose their own password when they sign in.</p>}
    </div>
  );
}

export function AddMember() {
  const [result, action, pending] = useActionState(createMember, null);
  return (
    <form action={action} className="admin-inline-form">
      <label>Full name<input name="name" maxLength={80} autoComplete="off" required /></label>
      <label>Work email<input name="email" type="email" maxLength={254} autoComplete="off" required /></label>
      <RoleSelect value="agent" />
      <button type="submit" disabled={pending}>{pending ? "Adding…" : "Add person"}</button>
      <Result result={result} />
    </form>
  );
}

type Person = { id: string; name: string; email: string; role: Role; active: boolean; temporary: boolean };

export function Member({ person, self }: { person: Person; self: boolean }) {
  const [result, action, pending] = useActionState(changeMember.bind(null, person.id), null);
  return (
    <form action={action} className="admin-panel admin-member">
      <div>
        <strong>{person.name}{self && " (you)"}</strong><small>{person.email}</small>
        <div className="admin-tags">
          <span className="admin-status" data-priority={person.active ? "Ready" : "Low"}>{person.active ? "Active" : "Deactivated"}</span>
          {person.active && person.temporary && <span className="admin-status" data-priority="Wait">Has not set a password</span>}
        </div>
      </div>
      {self ? <span>{roles[person.role].label}</span> : (
        <fieldset disabled={pending}>
          <legend className="sr-only">Manage {person.name}</legend>
          <RoleSelect value={person.role} />
          <button type="submit" name="task" value="role">Save role</button>
          <button type="submit" name="task" value="reset" className="admin-quiet" onClick={(event) => { if (!window.confirm(`Create a new password for ${person.name}? They will be signed out.`)) event.preventDefault(); }}>Reset password</button>
          <button type="submit" name="task" value="active" className="admin-quiet" onClick={(event) => { if (person.active && !window.confirm(`Stop ${person.name} from signing in?`)) event.preventDefault(); }}>{person.active ? "Deactivate" : "Activate"}</button>
        </fieldset>
      )}
      <Result result={result} />
    </form>
  );
}
