import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from "lucide-react";
import type { Anomaly } from "../../../types/models";
import { fullName } from "../../../utils/format";
import { anomalyDate, anomalyType, severityClass } from "../utils/anomaly";
import { AnomalyBadge } from "./AnomalyBadge";

export function AnomalyList({ rows, selected, page, pages, total, onSelect, onPage }: {
  rows: Anomaly[]; selected?: number; page: number; pages: number; total: number;
  onSelect: (id: number) => void; onPage: (value: number) => void;
}) {
  return (
    <section className="anomaly-list">
      <div className="anomaly-list-heading"><h2>Evidencija nepravilnosti</h2><span>{total}</span></div>
      {rows.map((a) => (
        <button type="button" key={a.id} className="anomaly-list-row" aria-pressed={selected === a.id}
          onClick={() => onSelect(a.id)}>
          <span className={"anomaly-row-icon " + (a.rijesena ? "resolved" : severityClass(a.ozbiljnost))}>
            {a.rijesena ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          </span>
          <span className="anomaly-row-text">
            <strong>{anomalyType(a.tip)}</strong>
            <span>{fullName(a)} · #{a.id}</span>
            <small>{anomalyDate(a.datum_detekcije)}</small>
          </span>
          <span className="anomaly-row-meta">
            <AnomalyBadge severity={a.ozbiljnost} />
            {a.rijesena && <small>Riješena</small>}
          </span>
          <ChevronRight size={15} className="anomaly-row-arrow"/>
        </button>
      ))}
      {!rows.length && <div className="anomaly-list-empty"><CheckCircle2 size={25}/><p>Nema nepravilnosti za odabrane filtere.</p></div>}
      {pages > 1 && (
        <div className="anomaly-pagination">
          <span>{page + 1} / {pages}</span>
          <button type="button" aria-label="Prethodna stranica" disabled={page === 0} onClick={() => onPage(page - 1)}><ChevronLeft size={16}/></button>
          <button type="button" aria-label="Sljedeća stranica" disabled={page >= pages - 1} onClick={() => onPage(page + 1)}><ChevronRight size={16}/></button>
        </div>
      )}
    </section>
  );
}
