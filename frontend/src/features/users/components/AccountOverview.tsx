import { ShieldCheck, UsersRound, UserRound } from "lucide-react";
import type { User } from "../../../types/models";
import { accountStats } from "../utils/accounts";

export function AccountOverview({ users }: { users: User[] }) {
  const stats = accountStats(users);
  const percent = stats.total ? stats.active / stats.total * 100 : 0;
  const inactivePercent = stats.total ? stats.inactive / stats.total * 100 : 0;
  return (
    <section className="accounts-overview" aria-label="Pregled korisničkih računa">
      <div className="accounts-total">
        <div className="accounts-total-icon"><ShieldCheck size={24}/></div>
        <div><span>Ukupno računa</span><strong>{stats.total}</strong></div>
      </div>
      <div className="accounts-roles">
        <div><span className="accounts-role-icon"><ShieldCheck size={18}/></span>
          <div><strong>{stats.admins}</strong><p>Administratora</p></div></div>
        <div><span className="accounts-role-icon mint"><UserRound size={18}/></span>
          <div><strong>{stats.workers}</strong><p>Radničkih računa</p></div></div>
      </div>
      <div className="accounts-availability">
        <div className="accounts-availability-title"><UsersRound size={16}/> Status računa</div>
        <div className="accounts-status-track" aria-hidden="true">
          <span style={{ width: percent + "%" }} />
          <span style={{ width: inactivePercent + "%" }} />
        </div>
        <div className="accounts-status-labels">
          <span><i className="active-dot"/><b>{stats.active}</b> aktivnih</span>
          <span><i className="inactive-dot"/><b>{stats.inactive}</b> neaktivnih</span>
          {stats.total - stats.active - stats.inactive > 0 &&
            <span>{stats.total - stats.active - stats.inactive} nepoznato</span>}
        </div>
      </div>
    </section>
  );
}
