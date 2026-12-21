import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { months, type CalendarMode } from "../utils/calendar";

type Props = {
  month: Date;
  mode: CalendarMode;
  onMode: (value: CalendarMode) => void;
  onMove: (offset: number) => void;
  onToday: () => void;
};

export function CalendarToolbar({ month, mode, onMode, onMove, onToday }: Props) {
  return (
    <div className="audit-toolbar">
      <div className="audit-month-controls">
        <div className="audit-month-icon"><CalendarDays size={20}/></div>
        <h2>{months[month.getMonth()]} {month.getFullYear()}.</h2>
        <div className="audit-arrows">
          <button type="button" aria-label="Prethodni mjesec" onClick={() => onMove(-1)}><ChevronLeft size={17}/></button>
          <button type="button" aria-label="Sljedeći mjesec" onClick={() => onMove(1)}><ChevronRight size={17}/></button>
        </div>
        <button type="button" className="audit-today-button" onClick={onToday}>Danas</button>
      </div>
      <div className="audit-mode" aria-label="Način prikaza datuma">
        <button type="button" aria-pressed={mode === "payment"} onClick={() => onMode("payment")}>Datum isplate</button>
        <button type="button" aria-pressed={mode === "audit"} onClick={() => onMode("audit")}>Datum evidencije</button>
      </div>
    </div>
  );
}
