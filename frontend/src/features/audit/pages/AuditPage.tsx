import { useState } from "react";
import { Feedback } from "../../../components/ui/Feedback";
import { money } from "../../../utils/format";
import { useAudit } from "../hooks/useAudit";
import { CalendarToolbar } from "../components/CalendarToolbar";
import { AuditCalendar } from "../components/AuditCalendar";
import { AuditDayDetails } from "../components/AuditDayDetails";
import { dateKey, joinEntries, groupDays, monthStart, moveMonth, sumInserts, type CalendarMode } from "../utils/calendar";
import "../../../styles/audit-calendar.css";

export function AuditPage() {
  const query = useAudit();
  const today = dateKey(new Date());
  const [month, setMonth] = useState(() => monthStart(new Date()));
  const [mode, setMode] = useState<CalendarMode>("payment");
  const [selected, setSelected] = useState("");

  const entries = joinEntries(query.data?.logs ?? [], query.data?.payments ?? [], mode);
  const days = groupDays(entries);
  const prefix = dateKey(month).slice(0, 7);
  const monthEntries = entries.filter((entry) => entry.day.startsWith(prefix + "-"));
  const activeDays = Object.keys(days).filter((key) => key.startsWith(prefix + "-")).sort();
  const day = selected || activeDays[activeDays.length - 1] || (today.startsWith(prefix) ? today : dateKey(month));
  const missing = entries.filter(entry => !entry.day).length;

  function selectDay(key: string) {
    const [year, month] = key.split("-").map(Number);
    setMonth(new Date(year, month - 1, 1));
    setSelected(key);
  }

  return (
    <div className="audit-page">
      <Feedback loading={query.loading} error={query.error}/>
      {query.data && <>
        <div className="audit-workspace">
          <section className="audit-calendar-panel">
            <CalendarToolbar month={month} mode={mode}
              onMode={(value) => { setMode(value); setSelected(""); }}
              onMove={(offset) => { setMonth(moveMonth(month, offset)); setSelected(""); }}
              onToday={() => selectDay(today)}/>
            <div className="audit-month-summary">
              <div><strong>{monthEntries.length}</strong><span>Zapisa u mjesecu</span></div>
              <div><strong>{activeDays.length}</strong><span>Dana s aktivnostima</span></div>
              <div><strong>{money(sumInserts(monthEntries))}</strong><span>Iznos unosa</span></div>
            </div>
            <AuditCalendar month={month} days={days} selected={day} today={today} onSelect={selectDay}/>
            <p className="audit-mode-note">{mode === "payment" ? "Zapisi su raspoređeni prema datumu pripadajuće isplate." : "Zapisi su raspoređeni prema stvarnom vremenu evidentiranja u bazi."}
              {missing > 0 && " " + missing + " zapisa nema datum za ovaj prikaz."}</p>
          </section>
          <AuditDayDetails key={mode + day} day={day} entries={days[day] ?? []}/>
        </div>
      </>}
    </div>
  );
}
