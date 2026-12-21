import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { DataTable } from "../../../components/ui/DataTable";
import { fullName } from "../../../utils/format";
import type { Worker } from "../../../types/models";

export function DepartmentMembers({ workers }: { workers: Worker[] }) {
  const [search, setSearch] = useState("");
  const visible = workers.filter((worker) =>
    (fullName(worker) + " " + worker.sifra + " " + worker.radno_mjesto)
      .toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section className="org-members">
      <div className="org-members-heading">
        <div className="org-heading"><h2>Radnici odjeljenja</h2><span>{workers.length}</span></div>
        <div className="org-search">
          <Search size={15} aria-hidden="true" />
          <input aria-label="Pretraga radnika odjeljenja" placeholder="Pronađi radnika…" value={search}
            onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>
      <DataTable rows={visible} rowKey={(w) => w.id} pageSize={6} columns={[
        { key: "radnik", label: "Radnik", sort: fullName, cell: (w) => (
          <Link className="org-person" to={"/radnici/" + w.id}>
            <span className="org-person-avatar" aria-hidden="true">{w.ime.charAt(0)}{w.prezime.charAt(0)}</span>
            <span><strong>{fullName(w)}</strong><small>{w.sifra}</small></span>
            <ArrowUpRight size={13} className="org-person-arrow" />
          </Link>
        ) },
        { key: "pozicija", label: "Radno mjesto", cell: (w) => w.radno_mjesto, sort: (w) => w.radno_mjesto },
        { key: "status", label: "Status", cell: (w) => (
          <span className={w.aktivan ? "org-status active" : "org-status"}>
            <span />{w.aktivan ? "Aktivan" : "Neaktivan"}
          </span>
        ) },
      ]} />
    </section>
  );
}
