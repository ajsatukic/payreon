import { Building2, Pencil, Trash2 } from "lucide-react";
import type { DepartmentStats } from "../utils/statistics";
import { departmentMoney } from "../utils/statistics";
import { DepartmentMembers } from "./DepartmentMembers";

export function DepartmentOverview({ stats, busy, onEdit, onDelete }: {
  stats: DepartmentStats; busy: boolean; onEdit: () => void; onDelete: () => void;
}) {
  const { department, members, activeCount, inactiveCount, baseSalary } = stats;
  const activePercent = members.length ? activeCount / members.length * 100 : 0;
  return (
    <div className="org-overview">
      <section className="org-detail-head">
        <div className="org-detail-title">
          <div className="org-detail-icon"><Building2 size={24} /></div>
          <div><span>Šifra: {department.sifra}</span><h2>{department.naziv}</h2></div>
        </div>
        <div className="org-detail-actions">
          <button type="button" disabled={busy} onClick={onEdit}><Pencil size={14} /> Uredi</button>
          <button type="button" disabled={busy || members.length > 0}
            aria-label="Obriši odjeljenje"
            title={members.length ? "Odjeljenje nije moguće obrisati dok ima dodijeljene radnike." : "Obriši odjeljenje"}
            onClick={onDelete}><Trash2 size={14} /></button>
        </div>
      </section>
      <div className="org-dept-stats">
        <div><span>Radnici</span><strong>{members.length}</strong></div>
        <div><span>Aktivni</span><strong>{activeCount}</strong></div>
        <div><span>Osnovne plate aktivnih radnika</span><strong>{departmentMoney(baseSalary)}</strong></div>
      </div>
      <div className="org-composition">
        <div className="org-composition-label">
          <span><i /> Aktivni <strong>{activeCount}</strong></span>
          <span><i /> Neaktivni <strong>{inactiveCount}</strong></span>
        </div>
        <div className="org-composition-track" aria-hidden="true">
          <div style={{ width: activePercent + "%" }} />
        </div>
      </div>
      <DepartmentMembers key={department.id} workers={members} />
    </div>
  );
}
