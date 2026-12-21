import { calendarDays, dateLabel, weekdays, type AuditEntry } from "../utils/calendar";

type Props = {
  month: Date;
  days: Record<string, AuditEntry[]>;
  selected: string;
  today: string;
  onSelect: (key: string) => void;
};

export function AuditCalendar({ month, days, selected, today, onSelect }: Props) {
  return (
    <div className="audit-calendar">
      <div className="audit-weekdays">
        {weekdays.map((day) => <span key={day}>{day}</span>)}
      </div>
      <div className="audit-days">
        {calendarDays(month).map((day) => {
          const count = days[day.key]?.length ?? 0;
          const intensity = count === 0 ? "none" : count <= 5 ? "low" : count <= 20 ? "medium" : "high";
          return (
            <button type="button" key={day.key} className={"audit-day " + intensity + (!day.inMonth ? " outside" : "") + (day.weekend ? " weekend" : "")}
              aria-label={dateLabel(day.key) + ", broj zapisa: " + count}
              aria-pressed={day.key === selected} aria-current={day.key === today ? "date" : undefined}
              onClick={() => onSelect(day.key)}>
              <span className="audit-day-number">{day.day}</span>
              <span className="audit-day-info">{count > 0 && <><i/><strong>{count}</strong><span>zap.</span></>}</span>
            </button>
          );
        })}
      </div>
      <div className="audit-legend">
        <span><i className="none"/> 0</span><span><i className="low"/> 1–5</span>
        <span><i className="medium"/> 6–20</span><span><i className="high"/> 21+</span>
        <span className="audit-legend-label">zapisa dnevno</span>
      </div>
    </div>
  );
}
