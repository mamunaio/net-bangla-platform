import { Check, Minus } from "lucide-react";
import { enquiryDirectory } from "@/lib/enquiries";
import { can, permissions, roles, type Permission, type Role } from "@/lib/roles";
import { listUsers } from "@/lib/users";
import { requireUser } from "../session";
import { AddMember, Member } from "./members";

export default async function TeamPage() {
  const current = await requireUser("team");
  const users = await listUsers();
  const roleKeys = Object.keys(roles) as Role[];
  return (
    <div className="admin-overview">
      <header className="admin-page-heading"><div><h1>Team</h1><p>Give each person their own account and choose what they can do.</p></div></header>
      {!enquiryDirectory() ? <p>Storage has not been configured.</p> : <>
        <section className="admin-panel"><h2>Add a person</h2><AddMember /></section>
        <section>
          <h2>People ({users.length})</h2>
          {users.length === 0 ? <p className="admin-empty">No accounts yet. Only the main administrator can sign in.</p> : (
            <ul className="admin-list">{users.map(({ id, name, email, role, active, temporary }) => (
              <li key={id}><Member person={{ id, name, email, role, active, temporary }} self={id === current.id} /></li>
            ))}</ul>
          )}
          <p className="admin-crm-results">The main administrator signs in with the password set on the server and is not listed here.</p>
        </section>
      </>}
      <section>
        <h2>What each role can do</h2>
        <div className="admin-panel admin-table" tabIndex={0} role="group" aria-label="Role permissions">
          <table>
            <thead><tr><th scope="col">Permission</th>{roleKeys.map((role) => <th scope="col" key={role}>{roles[role].label}</th>)}</tr></thead>
            <tbody>{(Object.keys(permissions) as Permission[]).map((permission) => (
              <tr key={permission}><th scope="row">{permissions[permission]}</th>{roleKeys.map((role) => (
                <td key={role}>{can({ role }, permission) ? <Check role="img" aria-label="Yes" /> : <Minus role="img" aria-label="No" />}</td>
              ))}</tr>
            ))}</tbody>
          </table>
        </div>
        <p className="admin-crm-results">Agents see only the leads assigned to them.</p>
      </section>
    </div>
  );
}
