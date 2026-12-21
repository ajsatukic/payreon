import { Fragment } from "react";
import { BriefcaseBusiness, ChevronDown, Pencil, Trash2 } from "lucide-react";
import type { Catalog } from "../../../types/models";
import { positionMoney, type PositionStats } from "../utils/statistics";
import { JobPositionDetails } from "./JobPositionDetails";

export function JobPositionList({ positions, expanded, maxMembers, busy, onToggle, onEdit, onDelete }: {
  positions: PositionStats[]; expanded: number | null; maxMembers: number; busy: boolean;
  onToggle: (id: number) => void; onEdit: (position: Catalog) => void; onDelete: (position: Catalog) => void;
}) {
  return (
    <div className="position-list">
      <div className="position-list-heading">
        <span>Radno mjesto</span><span>Radnici</span><span>Odjeljenja</span><span>Prosj. osnovna plata aktivnih</span><span>Akcije</span>
      </div>
      {positions.map((stats) => {
        const { position, members, activeCount, departments, averageSalary } = stats;
        const open = expanded === position.id;
        return (
          <Fragment key={position.id}>
            <div className={open ? "position-row expanded" : "position-row"}>
              <button type="button" className="position-name" aria-expanded={open}
                aria-controls={open ? "position-detail-" + position.id : undefined}
                onClick={() => onToggle(position.id)}>
                <span className="position-icon"><BriefcaseBusiness size={18} /></span>
                <span className="position-name-text"><strong>{position.naziv}</strong><small>{position.sifra}</small></span>
                <ChevronDown size={15} className="position-chevron" />
              </button>
              <div className="position-worker-count">
                <div><strong>{members.length}</strong><span>{activeCount} aktivnih</span></div>
                <div className="position-count-track" aria-hidden="true">
                  <div style={{ width: (maxMembers ? members.length / maxMembers * 100 : 0) + "%" }} />
                </div>
              </div>
              <div className="position-dept-count"><strong>{departments.length}</strong><span>odjeljenja</span></div>
              <div className="position-salary"><strong>{positionMoney(averageSalary)}</strong></div>
              <div className="position-actions">
                <button type="button" disabled={busy} aria-label={"Uredi " + position.naziv}
                  title="Uredi" onClick={() => onEdit(position)}><Pencil size={15} /></button>
                <button type="button" disabled={busy || members.length > 0}
                  aria-label={"Obriši " + position.naziv}
                  title={members.length ? "Radno mjesto ima dodijeljene radnike." : "Obriši"}
                  onClick={() => onDelete(position)}><Trash2 size={15} /></button>
              </div>
            </div>
            {open && <div id={"position-detail-" + position.id}><JobPositionDetails stats={stats} /></div>}
          </Fragment>
        );
      })}
      {!positions.length && <div className="empty">Nema radnih mjesta za prikaz.</div>}
    </div>
  );
}
