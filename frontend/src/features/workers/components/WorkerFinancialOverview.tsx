import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Payment, Worker } from "../../../types/models";
import { paymentTrend, profileDate, profileMoney } from "../utils/profile";

export function WorkerFinancialOverview({ worker, payments }: { worker: Worker; payments: Payment[] }) {
  const last = [...payments].sort((a, b) => b.datum_isplate.localeCompare(a.datum_isplate))[0];

  return (
    <section className="worker-financial">
      <h2>Finansijski pregled</h2>
      <div className="worker-pay-stats">
        <div><span>Osnovna plata</span><strong>{profileMoney(worker.plata)}</strong></div>
        <div><span>Stimulacija</span><strong>{profileMoney(worker.stimulacija)}</strong></div>
      </div>

      <div className="worker-chart-heading">
        <h3>Isplate po mjesecima</h3><span>Posljednjih 6 mjeseci</span>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={paymentTrend(payments)} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="worker-pay-mint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#78BDB5" stopOpacity={0.65} />
              <stop offset="100%" stopColor="#78BDB5" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#e3ebef" strokeDasharray="4 4" />
          <XAxis dataKey="mjesec" axisLine={false} tickLine={false} fontSize={11} />
          <YAxis width={50} axisLine={false} tickLine={false} fontSize={10}
            tickFormatter={(v) => Number(v).toLocaleString("de-DE", { maximumFractionDigits: 0 })} />
          <Tooltip formatter={(v) => [profileMoney(Number(v)), "Isplaćeno"]} />
          <Area type="monotone" dataKey="iznos" stroke="#344F6A" strokeWidth={2.5}
            fill="url(#worker-pay-mint)" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="worker-last-payment">
        <div><span>Posljednja evidentirana isplata</span><small>{last ? profileDate(last.datum_isplate) : "Nema isplata"}</small></div>
        <strong>{last ? profileMoney(last.iznos) : "—"}</strong>
      </div>
    </section>
  );
}
