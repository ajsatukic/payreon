import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { useReport, useReportOptions } from "../hooks/useReports";
import { ReportFilters } from "../components/ReportFilters";
import { ReportStatistics } from "../components/ReportStatistics";
import { ReportCharts } from "../components/ReportCharts";
import { ReportPayments } from "../components/ReportPayments";
import { Feedback } from "../../../components/ui/Feedback";
import { presetDates, reportDate } from "../utils/report";
import { fullName } from "../../../utils/format";
import type { Range, PeriodPreset } from "../types/report.types";
import "../../../styles/reports.css";

export function ReportsPage() {
  const [range, setRange] = useState<Range>(() => ({ ...presetDates("month"), radnik_id: "", odjeljenje_id: "" }));
  const [applied, setApplied] = useState<Range>(range);
  const [preset, setPreset] = useState<PeriodPreset>("month");
  const [validation, setValidation] = useState("");
  const options = useReportOptions();
  const query = useReport(applied);
  const dirty = Object.keys(range).some((key) => range[key as keyof Range] !== applied[key as keyof Range]);

  function generate() {
    if (!range.od || !range.do || range.od > range.do) {
      setValidation("Unesi ispravan period. Datum od ne može biti poslije datuma do.");
      return;
    }
    setValidation("");
    setApplied({ ...range });
  }

  const data = query.data;
  const worker = options.data?.workers.find((w) => String(w.id) === data?.range.radnik_id);
  const department = options.data?.departments.find((d) => String(d.id) === data?.range.odjeljenje_id);

  return (
    <div className="reports-page">
      <Feedback loading={options.loading || query.loading} error={validation || options.error || query.error} />
      <ReportFilters range={range} preset={preset}
        onChange={(value) => { setRange(value); setValidation(""); }}
        onPreset={setPreset} onSubmit={generate}
        workers={options.data?.workers ?? []} departments={options.data?.departments ?? []}
        busy={options.loading || query.loading} dirty={dirty} />
      {data && !query.loading && (
        <>
          <div className="report-result-heading">
            <div><h2>Finansijski izvještaj</h2><p>{department?.naziv ?? "Sva odjeljenja"} · {worker ? fullName(worker) : "Svi radnici"}</p></div>
            <span><CalendarDays size={15} />{reportDate(data.range.od)} – {reportDate(data.range.do)}</span>
          </div>
          <ReportStatistics stats={data.report.statistika} />
          <ReportCharts payments={data.report.isplate} range={data.range} />
          <ReportPayments key={JSON.stringify(data.range)} report={data.report} range={data.range}
            scope={{
              department: department?.naziv ?? (data.range.odjeljenje_id ? "Odjeljenje #" + data.range.odjeljenje_id : "Sva odjeljenja"),
              worker: worker ? fullName(worker) : (data.range.radnik_id ? "Radnik #" + data.range.radnik_id : "Svi radnici"),
            }} />
        </>
      )}
    </div>
  );
}
