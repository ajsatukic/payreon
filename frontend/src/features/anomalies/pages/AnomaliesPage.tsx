import { useState } from "react";
import { ScanLine, ShieldCheck } from "lucide-react";
import { useAnomalies } from "../hooks/useAnomalies";
import { anomaliesService } from "../services/anomalies.service";
import { Feedback } from "../../../components/ui/Feedback";
import { AnomalySummary } from "../components/AnomalySummary";
import { AnomalyFilters } from "../components/AnomalyFilters";
import { AnomalyList } from "../components/AnomalyList";
import { AnomalyDetails } from "../components/AnomalyDetails";
import { anomalyStats, filterAnomalies, type SeverityFilter, type StatusFilter } from "../utils/anomaly";
import "../../../styles/anomalies.css";

const pageSize = 7;

export function AnomaliesPage() {
  const { query, mutation } = useAnomalies();
  const [status, setStatus] = useState<StatusFilter>("open");
  const [severity, setSeverity] = useState<SeverityFilter>("");
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<number>();
  const [action, setAction] = useState<"scan" | "resolve">("scan");

  const rows = query.data ?? [];
  const stats = anomalyStats(rows);
  const visible = filterAnomalies(rows, status, severity, type, search);
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));
  const currentPage = Math.min(page, pages - 1);
  const pageRows = visible.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const current = pageRows.find((a) => a.id === selected) ?? pageRows[0];
  const busy = query.loading || mutation.busy;

  function resetPage() {
    setPage(0);
    setSelected(undefined);
  }
  async function scan() {
    setAction("scan");
    await mutation.run(anomaliesService.scan, () => { setStatus("open"); setSeverity(""); setType(""); setSearch(""); resetPage(); });
  }
  return (
    <div className="anomalies-page">
      <Feedback loading={busy} error={query.error || mutation.error}
        notice={mutation.notice ? action === "scan" ? "SQL provjera završena. Evidencija je osvježena." : "Anomalija je označena kao riješena." : ""} />
      <div className="anomaly-page-heading">
        <div><h2>Kontrola isplata</h2><p>Pregled nepravilnosti detektovanih SQL provjerom.</p></div>
        <button className="primary" type="button" disabled={busy} onClick={() => void scan()}>
          <ScanLine size={17}/>{mutation.busy && action === "scan" ? "Provjera u toku…" : "Pokreni SQL provjeru"}
        </button>
      </div>
      {query.data && (
        <>
          <AnomalySummary rows={rows}/>
          <section className="anomaly-workspace">
            <AnomalyFilters status={status} severity={severity} type={type} search={search} counts={stats}
              onStatus={(v) => { setStatus(v); resetPage(); }}
              onSeverity={(v) => { setSeverity(v); resetPage(); }}
              onType={(v) => { setType(v); resetPage(); }}
              onSearch={(v) => { setSearch(v); resetPage(); }} />
            <div className="anomaly-workspace-grid">
              <AnomalyList rows={pageRows} selected={current?.id} page={currentPage} pages={pages} total={visible.length}
                onSelect={setSelected} onPage={(value) => { setPage(value); setSelected(undefined); }} />
              {current ? <AnomalyDetails key={current.id} anomaly={current} busy={busy}
                onResolve={() => { setAction("resolve"); return mutation.run(() => anomaliesService.resolve(current.id)); }} />
                : <div className="anomaly-detail-empty"><ShieldCheck size={34}/><p>Nema odabrane nepravilnosti.</p></div>}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
