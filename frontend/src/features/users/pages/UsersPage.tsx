import { useState } from "react";
import { UserRoundPlus } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { Feedback } from "../../../components/ui/Feedback";
import { useUsers } from "../hooks/useUsers";
import { usersService } from "../services/users.service";
import { AccountForm } from "../components/AccountForm";
import { AccountOverview } from "../components/AccountOverview";
import { AccountFilters } from "../components/AccountFilters";
import { AccountsTable } from "../components/AccountsTable";
import { accountRows, accountStats, availableWorkers, filterAccounts, type RoleFilter, type StatusFilter } from "../utils/accounts";
import "../../../styles/users.css";

const pageSize = 10;

export function UsersPage() {
  const { user } = useAuth();
  const { query, mutation } = useUsers();
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<RoleFilter>("");
  const [status, setStatus] = useState<StatusFilter>("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const users = query.data?.users ?? [];
  const workers = query.data?.workers ?? [];
  const rows = filterAccounts(accountRows(users, workers), role, status, search);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pages - 1);

  return (
    <div className="accounts-page">
      <Feedback loading={query.loading} error={query.error || (!open ? mutation.error : "")}
        notice={mutation.notice ? "Novi korisnički račun je kreiran." : ""} />
      <div className="accounts-heading">
        <div><h2>Korisnički računi</h2><p>Pregled pristupa sistemu i povezanih radnika.</p></div>
        <button type="button" className="primary" disabled={!query.data || query.loading || mutation.busy}
          onClick={() => { mutation.clear(); setOpen(true); }}><UserRoundPlus size={17}/> Novi korisnik</button>
      </div>
      {query.data && <>
        <AccountOverview users={users}/>
        <section className="accounts-directory">
          <AccountFilters counts={accountStats(users)} role={role} status={status} search={search}
            onRole={(value) => { setRole(value); setPage(0); }}
            onStatus={(value) => { setStatus(value); setPage(0); }}
            onSearch={(value) => { setSearch(value); setPage(0); }} />
          <AccountsTable rows={rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize)}
            currentUser={user?.id} page={currentPage} pages={pages} total={rows.length} onPage={setPage}/>
        </section>
      </>}
      {open && <AccountForm workers={availableWorkers(users, workers)} onClose={() => { setOpen(false); mutation.clear(); }}
        busy={mutation.busy} error={mutation.error} onSave={(value) => void mutation.run(
          () => usersService.create(value), () => { setOpen(false); setRole(""); setStatus(""); setSearch(value.korisnicko_ime); setPage(0); },
        )}/>}
    </div>
  );
}
