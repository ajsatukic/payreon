import { Search } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import { anomalyTypes, type SeverityFilter, type StatusFilter } from "../utils/anomaly";

export function AnomalyFilters({ status, severity, type, search, counts, onStatus, onSeverity, onType, onSearch }: {
  status: StatusFilter; severity: SeverityFilter; type: string; search: string;
  counts: { open: number; resolved: number; total: number };
  onStatus: (value: StatusFilter) => void;
  onSeverity: (value: SeverityFilter) => void;
  onType: (value: string) => void;
  onSearch: (value: string) => void;
}) {
  const tabs: { value: StatusFilter; label: string; count: number }[] = [
    { value: "open", label: "Otvorene", count: counts.open },
    { value: "resolved", label: "Riješene", count: counts.resolved },
    { value: "all", label: "Sve", count: counts.total },
  ];
  return (
    <div className="anomaly-filter-bar">
      <nav className="anomaly-tabs" aria-label="Status anomalije">
        {tabs.map((tab) => (
          <button key={tab.value} type="button" aria-pressed={status === tab.value}
            onClick={() => onStatus(tab.value)}>{tab.label}<span>{tab.count}</span></button>
        ))}
      </nav>
      <div className="anomaly-filter-controls">
        <div className="anomaly-search">
          <Search size={15} aria-hidden="true" />
          <input aria-label="Pretraga anomalija" placeholder="Pretraži radnika ili nepravilnost…" value={search}
            onChange={(e) => onSearch(e.target.value)} />
        </div>
        <CustomSelect label="Ozbiljnost" value={severity} onChange={(v) => onSeverity(v as SeverityFilter)}
          options={[{ value: "", label: "Sve ozbiljnosti" }, { value: "VISOKA", label: "Visoka" },
            { value: "SREDNJA", label: "Srednja" }, { value: "NISKA", label: "Niska" }]} />
        <CustomSelect label="Tip anomalije" value={type} onChange={onType}
          options={[{ value: "", label: "Svi tipovi" }, ...anomalyTypes]} />
      </div>
    </div>
  );
}
