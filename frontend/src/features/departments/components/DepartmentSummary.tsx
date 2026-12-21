import { Building2, UsersRound, UserRoundCheck, Layers3 } from "lucide-react";
import type { DepartmentStats } from "../utils/statistics";

export function DepartmentSummary({ departments }: { departments: DepartmentStats[] }) {
  const stats = [
    { label: "Odjeljenja", value: departments.length, icon: Building2 },
    { label: "Ukupno radnika", value: departments.reduce((sum, d) => sum + d.members.length, 0), icon: UsersRound },
    { label: "Aktivni radnici", value: departments.reduce((sum, d) => sum + d.activeCount, 0), icon: UserRoundCheck },
    { label: "Bez radnika", value: departments.filter((d) => d.members.length === 0).length, icon: Layers3 },
  ];

  return (
    <section className="org-summary" aria-label="Organizacija u brojkama">
      {stats.map(({ label, value, icon: Icon }) => (
        <div className="org-summary-item" key={label}>
          <div className="org-summary-icon"><Icon size={19} /></div>
          <div><span>{label}</span><strong>{value}</strong></div>
        </div>
      ))}
    </section>
  );
}
