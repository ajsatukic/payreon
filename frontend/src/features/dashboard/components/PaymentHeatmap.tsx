import type { Payment } from "../../../types/models";
import { dateOnly } from "../../../utils/format";
export function PaymentHeatmap({ payments }: { payments: Payment[] }) {
  const days = Array.from({ length: 84 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 83 + i);
    const key = d.toLocaleDateString("sv-SE");
    return {
      key,
      count: payments.filter((p) => dateOnly(p.datum_isplate) === key).length,
    };
  });
  return (
    <section className="panel span2">
      <small>AKTIVNOST</small>
      <h2>Kalendar isplata · posljednja 84 dana</h2>
      <div className="heat">
        {days.map((d) => (
          <div
            key={d.key}
            title={d.key + ": " + d.count + " isplata"}
            aria-label={d.key + ": " + d.count + " isplata"}
            style={{
              background: ["#e8eef1", "#D5EAE6", "#78BDB5", "#344F6A"][
                Math.min(d.count, 3)
              ],
            }}
          />
        ))}
      </div>
      <div className="heat-legend">
        {[
          ["#e8eef1", "0 isplata"],
          ["#D5EAE6", "1 isplata"],
          ["#78BDB5", "2 isplate"],
          ["#344F6A", "3+ isplata"],
        ].map(([color, label]) => (
          <div className="heat-legend-item" key={label}>
            <span style={{ background: color }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
