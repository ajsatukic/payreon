import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { DataTable } from "../../../components/ui/DataTable";
import { fullName } from "../../../utils/format";
import type { PositionStats } from "../utils/statistics";

export function JobPositionDetails({ stats }: { stats: PositionStats }) {
  const [search, setSearch] = useState("");
  const visible = stats.members.filter((worker) =>
    (fullName(worker) + " " + worker.sifra + " " + worker.odjeljenje)
      .toLowerCase().includes(search.trim().toLowerCase())
  );
  return (
    <div className="position-detail">
      <section className="position-distribution">
        <h3>Raspodjela po odjeljenjima</h3>
        {stats.departments.map((department) => (
          <div className="position-department" key={department.id}>
            <div><span>{department.name}</span><strong>{department.count}</strong></div>
            <div className="position-department-track" aria-hidden="true">
              <div style={{ width: (department.count / stats.members.length * 100) + "%" }} />
            </div>
          </div>
        ))}
        {!stats.departments.length && <p>Nema dodijeljenih odjeljenja.</p>}
      </section>
      <section className="position-members">
        <div className="position-members-heading">
          <h3>Radnici na ovom radnom mjestu ({stats.members.length})</h3>
          <div className="positions-search">
            <Search size={14} aria-hidden="true" />
            <input aria-label="Pretraga dodijeljenih radnika" placeholder="Pronađi radnika…" value={search}
              onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <DataTable rows={visible} rowKey={(worker) => worker.id} pageSize={5} columns={[
          { key: "radnik", label: "Radnik", sort: fullName, cell: (worker) => (
            <Link className="position-member-link" to={"/radnici/" + worker.id}>
              <span className="position-initials" aria-hidden="true">{worker.ime.charAt(0)}{worker.prezime.charAt(0)}</span>
              <span>{fullName(worker)}</span><ArrowUpRight size={13} />
            </Link>
          ) },
          { key: "odjeljenje", label: "Odjeljenje", sort: (worker) => worker.odjeljenje, cell: (worker) => worker.odjeljenje },
          { key: "status", label: "Status", cell: (worker) => (
            <span className={worker.aktivan ? "position-member-status active" : "position-member-status"}>
              {worker.aktivan ? "Aktivan" : "Neaktivan"}
            </span>
          ) },
        ]} />
      </section>
    </div>
  );
}
