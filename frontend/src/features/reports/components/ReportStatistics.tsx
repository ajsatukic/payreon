import { Banknote, ChartNoAxesColumnIncreasing, Wallet, ArrowUpRight } from "lucide-react";
import type { Report } from "../../../types/models";
import { reportMoney } from "../utils/report";

export function ReportStatistics({ stats }: { stats: Report["statistika"] }) {
  return (
    <section className="report-summary" aria-label="Finansijski rezultati">
      <div className="report-summary-main">
        <div><Banknote size={20} /> <span>Ukupno isplaćeno</span></div>
        <strong>{reportMoney(stats.ukupno)}</strong>
      </div>
      {[
        { label: "Broj isplata", value: stats.broj_isplata, icon: Wallet },
        { label: "Prosječna isplata", value: reportMoney(stats.prosjek), icon: ChartNoAxesColumnIncreasing },
        { label: "Najveća isplata", value: reportMoney(stats.maksimum), icon: ArrowUpRight },
      ].map(({ label, value, icon: Icon }) => (
        <div className="report-summary-item" key={label}>
          <span><Icon size={15} />{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </section>
  );
}
