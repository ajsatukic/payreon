import { useState } from "react";
import { CalendarCheck, X, Info } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import { previousMonth } from "../../../utils/format";
import type { Payment, Worker } from "../../../types/models";
import { monthlyPreview, paymentMoney, periodLabel } from "../utils/ledger";

export function MonthlyPaymentControl({ onGenerate, onClose, busy, workers, payments }: {
  onGenerate: (period: string) => void;
  onClose: () => void;
  busy: boolean;
  workers: Worker[];
  payments: Payment[];
}) {
  const last = previousMonth();
  const [period, setPeriod] = useState(last);
  const year = Number(period.slice(0, 4));
  const earliest = Math.min(Number(last.slice(0, 4)), ...workers.map(w => Number(w.datum_zaposlenja.slice(0, 4))));
  const years = Array.from({ length: Math.max(1, Number(last.slice(0, 4)) - earliest + 1) }, (_, i) => Number(last.slice(0, 4)) - i);
  const options = Array.from({ length: 12 }, (_, i) => year + "-" + String(i + 1).padStart(2, "0"))
    .filter(value => value <= last).map(value => ({ value, label: periodLabel(value) }));
  const preview = monthlyPreview(workers, payments, period);

  return (
    <section className="payment-calc">
      <div className="payment-calc-heading">
        <div><CalendarCheck size={22}/><span><h2>Mjesečni obračun</h2><p>Automatski evidentiraj nedostajuće isplate za završeni mjesec.</p></span></div>
        <button type="button" className="payment-calc-close" aria-label="Zatvori obračun" disabled={busy} onClick={onClose}><X size={19}/></button>
      </div>
      <div className="payment-calc-fields">
        <CustomSelect label="Godina obračuna" disabled={busy} value={year}
          options={years.map(y => ({ value:y, label:String(y) }))}
          onChange={(value) => { const next = value + period.slice(4); setPeriod(next > last ? last : next); }}/>
        <CustomSelect label="Obračunski mjesec" disabled={busy} value={period} options={options} onChange={setPeriod}/>
      </div>
      <div className="payment-calc-stats">
        <div><strong>{preview.eligible}</strong><span>Radnika za obračun</span></div>
        <div><strong>{preview.existing}</strong><span>Već evidentirano</span></div>
        <div><strong>{preview.pending.length}</strong><span>Nove isplate</span></div>
        <div><strong>{paymentMoney(preview.amount)}</strong><span>Procijenjeni novi iznos</span></div>
      </div>
      <div className="payment-calc-footer">
        <p><Info size={15}/> Procjena prema trenutnim podacima. Postojeće automatske isplate se ne ponavljaju.</p>
        <button type="button" className="primary" disabled={busy || !preview.pending.length || period > last}
          onClick={() => { if (window.confirm("Evidentirati nedostajuće mjesečne isplate za " + periodLabel(period) + " ?")) onGenerate(period); }}>
          {busy ? "Obračun u toku..." : "Pokreni obračun"}
        </button>
      </div>
    </section>
  );
}
