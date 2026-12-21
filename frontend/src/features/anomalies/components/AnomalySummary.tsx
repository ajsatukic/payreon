import { Activity, AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import { anomalyStats } from "../utils/anomaly";
import type { Anomaly } from "../../../types/models";

export function AnomalySummary({ rows }: { rows: Anomaly[] }) {
  const stats = anomalyStats(rows);
  return (
    <section className="anomaly-summary" aria-label="Pregled anomalija">
      <div className="anomaly-summary-main">
        <div><Activity size={18} /><span>Otvorene nepravilnosti</span></div>
        <strong>{stats.open}</strong>
        <small>{stats.total} ukupno evidentiranih</small>
      </div>
      <div className="anomaly-summary-item">
        <span><ShieldAlert size={16} className="anomaly-high-icon" /> Visoka ozbiljnost</span>
        <strong>{stats.high}</strong><small>Otvorene</small>
      </div>
      <div className="anomaly-summary-item">
        <span><AlertTriangle size={16} className="anomaly-medium-icon" /> Srednja / niska</span>
        <strong>{stats.medium + stats.low}</strong><small>{stats.medium} srednja · {stats.low} niska</small>
      </div>
      <div className="anomaly-summary-item">
        <span><CheckCircle2 size={16} className="anomaly-ok-icon" /> Riješene</span>
        <strong>{stats.resolved}</strong><small>Evidentirano kao riješeno</small>
      </div>
    </section>
  );
}
