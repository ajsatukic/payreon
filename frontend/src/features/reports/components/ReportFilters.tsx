import { CalendarDays, ChartNoAxesCombined } from "lucide-react";
import type { Worker, Catalog } from "../../../types/models";
import { fullName } from "../../../utils/format";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import type { Range, PeriodPreset } from "../types/report.types";
import { presetDates } from "../utils/report";

export function ReportFilters({ range, preset, onChange, onPreset, onSubmit, workers, departments, busy, dirty }: {
  range: Range; preset: PeriodPreset;
  onChange: (r: Range) => void; onPreset: (p: PeriodPreset) => void;
  onSubmit: () => void; workers: Worker[]; departments: Catalog[]; busy: boolean; dirty: boolean;
}) {
  const availableWorkers = workers.filter((w) => !range.odjeljenje_id || w.odjeljenje_id === Number(range.odjeljenje_id));
  const presets: { value: PeriodPreset; label: string }[] = [
    { value: "month", label: "Ovaj mjesec" }, { value: "previous", label: "Prošli mjesec" },
    { value: "year", label: "Ova godina" }, { value: "custom", label: "Prilagođeno" },
  ];
  return (
    <form className="report-filter-panel" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <div className="report-filter-heading">
        <h2><CalendarDays size={17} /> Period i filteri</h2>
        <div className="report-presets" aria-label="Brzi izbor perioda">
          {presets.map(({ value, label }) => (
            <button type="button" key={value} aria-pressed={preset === value} disabled={busy}
              onClick={() => {
                onPreset(value);
                if (value !== "custom") onChange({ ...range, ...presetDates(value) });
              }}>{label}</button>
          ))}
        </div>
      </div>
      <div className="report-filter-grid">
        {(["od", "do"] as const).map((key) => (
          <label key={key} className="report-date-field">
            <span>{key === "od" ? "Datum od" : "Datum do"}</span>
            <input type="date" required disabled={busy} value={range[key]}
              onChange={(e) => { onPreset("custom"); onChange({ ...range, [key]: e.target.value }); }} />
          </label>
        ))}
        <div className="report-select-field">
          <span>Odjeljenje</span>
          <CustomSelect label="Odjeljenje" value={range.odjeljenje_id} disabled={busy}
            options={[{ value: "", label: "Sva odjeljenja" }, ...departments.map((d) => ({ value: d.id, label: d.naziv }))]}
            onChange={(value) => onChange({ ...range, odjeljenje_id: value,
              radnik_id: workers.some((w) => String(w.id) === range.radnik_id && (!value || w.odjeljenje_id === Number(value))) ? range.radnik_id : "",
            })} />
        </div>
        <div className="report-select-field">
          <span>Radnik</span>
          <CustomSelect label="Radnik" value={range.radnik_id} disabled={busy}
            options={[{ value: "", label: "Svi radnici" }, ...availableWorkers.map((w) => ({ value: w.id, label: fullName(w) }))]}
            onChange={(value) => onChange({ ...range, radnik_id: value })} />
        </div>
        <button type="submit" className="primary report-generate" disabled={busy}>
          <ChartNoAxesCombined size={16} /> {busy ? "Učitavanje…" : "Generiši izvještaj"}
        </button>
      </div>
      {dirty && <p className="report-dirty">Promijenjeni filteri još nisu primijenjeni na rezultate.</p>}
    </form>
  );
}
