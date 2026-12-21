import { Link } from "react-router-dom";
import { ArrowDown, ArrowUp, ArrowUpDown, ArrowUpRight, Pencil, Trash2, UsersRound } from "lucide-react";
import type { Worker } from "../../../types/models";
import { fullName } from "../../../utils/format";
import { profileMoney } from "../utils/profile";
import { workerInitials, type WorkerSort } from "../utils/directory";

type Props = {
  workers: Worker[];
  sort: WorkerSort;
  ascending: boolean;
  onSort: (value: WorkerSort) => void;
  onEdit: (worker: Worker) => void;
  onDelete: (worker: Worker) => void;
  busy: boolean;
};

export function WorkersTable({ workers, sort, ascending, onSort, onEdit, onDelete, busy }: Props) {
  const columns: { key: WorkerSort; label: string }[] = [
    { key: "name", label: "Radnik" }, { key: "code", label: "Šifra" }, { key: "department", label: "Odjeljenje" },
    { key: "job", label: "Radno mjesto" }, { key: "salary", label: "Plata" }, { key: "status", label: "Status" },
  ];
  return (
    <div className="directory-table-wrap">
      <table className="directory-table">
        <thead><tr>{columns.map(({ key, label }) => (
          <th key={key} scope="col" aria-sort={sort === key ? ascending ? "ascending" : "descending" : "none"}>
            <button type="button" className="directory-sort" onClick={() => onSort(key)}>{label}
              {sort === key ? (ascending ? <ArrowUp size={12}/> : <ArrowDown size={12}/>) : <ArrowUpDown size={11}/>}
            </button>
          </th>))}
          <th scope="col">Akcije</th>
        </tr></thead>
        <tbody>{workers.map((worker) => (
          <tr key={worker.id}>
            <td><Link className="directory-person" to={"/radnici/" + worker.id}>
              <span className={"directory-avatar " + (worker.aktivan ? "" : "inactive")}>{workerInitials(worker)}</span>
              <span><strong>{fullName(worker)}<ArrowUpRight size={12}/></strong>
                <span>{worker.tip_zaposlenja === "KONSULTANT" ? "Konsultant" : "Redovan"}</span></span>
            </Link></td>
            <td><span className="directory-code">{worker.sifra}</span></td>
            <td>{worker.odjeljenje}</td>
            <td>{worker.radno_mjesto}</td>
            <td className="directory-salary">{profileMoney(worker.plata)}</td>
            <td><span className={"directory-status " + (worker.aktivan ? "active" : "inactive")}><i/>{worker.aktivan ? "Aktivan" : "Neaktivan"}</span></td>
            <td><div className="directory-actions">
              <button type="button" aria-label={"Uredi " + fullName(worker)} title="Uredi" disabled={busy} onClick={() => onEdit(worker)}><Pencil size={16}/></button>
              <button type="button" className="directory-delete" aria-label={"Obriši " + fullName(worker)} title="Obriši" disabled={busy}
                onClick={() => { if (window.confirm("Trajno obrisati radnika " + fullName(worker) + "?")) onDelete(worker); }}><Trash2 size={16}/></button>
            </div></td>
          </tr>
        ))}</tbody>
      </table>
      {!workers.length && <div className="directory-empty"><UsersRound size={30}/><strong>Nema radnika za prikaz.</strong><p>Promijenite pretragu ili filtere.</p></div>}
    </div>
  );
}
