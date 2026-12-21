import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import type { Payment } from "../../../types/models";
import { money } from "../../../utils/format";
import { monthlyPayments } from "../utils/statistics";

export function MonthlyPaymentsChart({ payments }: { payments: Payment[] }) {
  const [period, setPeriod] = useState(6);
  const data = monthlyPayments(payments, period);
  const total = data.reduce((sum, month) => sum + month.iznos, 0);

  return (
    <section className="panel span2 dynamics-panel">
      <div className="analytics-heading">
        <div>
          <small>ANALITIKA</small>
          <h2>Dinamika isplata</h2>
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(Number(e.target.value))}
          aria-label="Period isplata"
        >
          <option value={6}>6 mjeseci</option>
          <option value={12}>12 mjeseci</option>
        </select>
      </div>

      <p>Ukupan iznos automatskih i ručnih isplata po mjesecima.</p>

      <div className="analytics-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={36}>
            <CartesianGrid stroke="#e3ebef" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="m" axisLine={false} tickLine={false} fontSize={12} />
            <YAxis
              axisLine={false}
              tickLine={false}
              fontSize={11}
              tickFormatter={(v) => v >= 1000 ? (v / 1000) + "k" : String(v)}
            />
            <Tooltip formatter={(v) => money(Number(v))} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
            <Bar dataKey="automatske" name="Automatske" stackId="payments"
              fill="#344F6A" radius={[0, 0, 0, 0]} />
            <Bar dataKey="rucne" name="Ručne" stackId="payments"
              fill="#78BDB5" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="analytics-summary">
        <div>
          <small>Ukupno u periodu</small>
          <strong>{money(total)}</strong>
        </div>
        <div>
          <small>Prosjek mjesečno</small>
          <strong>{money(total / period)}</strong>
        </div>
      </div>
    </section>
  );
}
