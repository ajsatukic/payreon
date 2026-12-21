import { useState } from "react";
import { ArrowUpRight, CalendarCheck, Clock3, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { money } from "../../../utils/format";
import { dateLabel, operationLabel, selectedEntries, sumInserts, type AuditEntry } from "../utils/calendar";

const pageSize = 6;

export function AuditDayDetails({ day, entries }: { day: string; entries: AuditEntry[] }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const filtered = selectedEntries(entries, search);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages - 1);
  return (
    <section className="audit-details" aria-label="Detalji odabranog dana">
      <div className="audit-details-header">
        <span>Odabrani dan</span>
        <h3>{dateLabel(day)}</h3>
        <div className="audit-day-summary">
          <div><strong>{entries.length}</strong><span>Zapisa</span></div>
          <div><strong>{money(sumInserts(entries))}</strong><span>Iznos unosa</span></div>
        </div>
      </div>
      {entries.length > 0 ? <>
        <label className="audit-search"><Search size={15}/><input aria-label="Pretraži zapise odabranog dana" placeholder="Radnik ili broj isplate..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }}/></label>
        <div className="audit-records">
          {filtered.slice(current * pageSize, (current + 1) * pageSize).map(({ log, payment }) => (
            <article className="audit-record" key={log.id}>
              <div className="audit-record-icon"><CalendarCheck size={16}/></div>
              <div className="audit-record-content">
                <div className="audit-record-name">
                  {payment ? <Link to={"/radnici/" + payment.radnik_id}>{payment.ime} {payment.prezime}<ArrowUpRight size={12}/></Link> : "Isplata #" + log.isplata_id}
                  <strong>{money(log.iznos)}</strong>
                </div>
                <div className="audit-record-meta"><span className="audit-operation">{operationLabel(log.operacija)}</span><span>#{log.isplata_id}</span></div>
                <div className="audit-record-time"><Clock3 size={11}/> Evidentirano {log.vrijeme_operacije.slice(0, 10).split("-").reverse().join(".")}. · {log.vrijeme_operacije.slice(11, 16)}</div>
              </div>
            </article>
          ))}
          {!filtered.length && <p className="audit-no-results">Nema rezultata pretrage.</p>}
        </div>
        <div className="audit-pagination"><span>{filtered.length} zapisa · {current + 1}/{pages}</span>
          <div><button type="button" aria-label="Prethodna stranica" disabled={current === 0} onClick={() => setPage(current - 1)}><ChevronLeft size={15}/></button>
          <button type="button" aria-label="Sljedeća stranica" disabled={current + 1 >= pages} onClick={() => setPage(current + 1)}><ChevronRight size={15}/></button></div>
        </div>
      </> : <div className="audit-empty"><CalendarCheck size={30}/><strong>Nema zapisa</strong><p>Za odabrani dan nema evidentiranih aktivnosti.</p></div>}
    </section>
  );
}
