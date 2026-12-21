import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, UserRound, UsersRound } from "lucide-react";
import { fullName } from "../../../utils/format";
import { accountDate, type AccountRow } from "../utils/accounts";
import { AccountRole, AccountStatus } from "./AccountBadges";

type Props = {
  rows: AccountRow[];
  currentUser?: number;
  page: number;
  pages: number;
  total: number;
  onPage: (page: number) => void;
};

export function AccountsTable({ rows, currentUser, page, pages, total, onPage }: Props) {
  return (
    <>
      {rows.length ? <div className="accounts-table-wrap">
        <table className="accounts-table">
          <thead><tr><th>Korisnički račun</th><th>Uloga</th><th>Povezani radnik</th><th>Status</th><th>Kreiran</th></tr></thead>
          <tbody>{rows.map(({ user, worker }) => (
            <tr key={user.id}>
              <td><div className="account-identity">
                <span className={"account-avatar " + (user.uloga === "ADMIN" ? "admin" : "")}>
                  {worker ? (worker.ime.charAt(0) + worker.prezime.charAt(0)).toUpperCase() : user.korisnicko_ime.slice(0, 2).toUpperCase()}
                </span>
                <div><strong>{user.korisnicko_ime}</strong>
                  {user.id === currentUser && <span className="account-you">Vaš račun</span>}
                </div>
              </div></td>
              <td><AccountRole user={user}/></td>
              <td>{worker ? <Link className="account-worker-link" to={"/radnici/" + worker.id}>
                <strong>{fullName(worker)}<ArrowUpRight size={13}/></strong>
                <span>{worker.odjeljenje}</span>
              </Link> : <span className="account-unlinked"><UserRound size={14}/>
                {user.radnik_id == null ? "Nije povezan" : "Radnik nije dostupan"}</span>}</td>
              <td><AccountStatus user={user}/></td>
              <td className="account-date">{accountDate(user.kreiran_at)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div> : <div className="accounts-empty"><UsersRound size={28}/><strong>Nema korisnika za ovaj prikaz.</strong><p>Promijenite filtere ili dodajte korisnika.</p></div>}
      <div className="accounts-pagination">
        <span>{total} {total === 1 ? "račun" : "računa"} · Stranica {page + 1}/{pages}</span>
        <div>
          <button type="button" aria-label="Prethodna stranica" disabled={page === 0} onClick={() => onPage(page - 1)}><ChevronLeft size={16}/></button>
          <button type="button" aria-label="Sljedeća stranica" disabled={page + 1 >= pages} onClick={() => onPage(page + 1)}><ChevronRight size={16}/></button>
        </div>
      </div>
    </>
  );
}
