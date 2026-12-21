import { BriefcaseBusiness, UsersRound, Layers3 } from "lucide-react";
import type { PositionStats } from "../utils/statistics";

export function JobPositionSummary({ positions }: { positions: PositionStats[] }) {
  const used = positions.filter((p) => p.members.length > 0).length;
  const unused = positions.length - used;
  return (
    <section className="positions-summary" aria-label="Pregled radnih mjesta">
      <div className="positions-summary-main">
        <span className="positions-summary-icon"><BriefcaseBusiness size={21} /></span>
        <div><span>Radna mjesta</span><strong>{positions.length}</strong></div>
      </div>
      <div className="positions-summary-coverage">
        <div className="positions-coverage-label">
          <span><i /> Sa radnicima <strong>{used}</strong></span>
          <span><i /> Bez radnika <strong>{unused}</strong></span>
        </div>
        <div className="positions-coverage-track" aria-hidden="true">
          <div style={{ width: (positions.length ? used / positions.length * 100 : 0) + "%" }} />
        </div>
      </div>
      <div className="positions-summary-count">
        <UsersRound size={19} /><div><span>Aktivni radnici</span><strong>{positions.reduce((sum, p) => sum + p.activeCount, 0)}</strong></div>
      </div>
      <div className="positions-summary-count">
        <Layers3 size={19} /><div><span>Dodijeljeni radnici</span><strong>{positions.reduce((sum, p) => sum + p.members.length, 0)}</strong></div>
      </div>
    </section>
  );
}
