import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { Dashboard, Payment } from "../../../types/models";
import { money } from "../../../utils/format";
import { monthlyPayments } from "../utils/statistics";
export function PayrollOverview({
  stats,
  payments,
}: {
  stats: Dashboard;
  payments: Payment[];
}) {
  return (
    <section className="hero span2">
      <small>FINANSIJSKI PREGLED</small>
      <div className="heroamount">{money(stats.isplaceno_mjesec)}</div>
      <p>Isplaćeno ovog mjeseca</p>
      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={monthlyPayments(payments)}>
          <defs>
            <linearGradient id="mint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#78BDB5" stopOpacity={0.7} />
              <stop offset="100%" stopColor="#78BDB5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="m" stroke="#D5EAE6" fontSize={11} />
          <Tooltip formatter={(v) => money(Number(v))} />
          <Area
            type="monotone"
            dataKey="iznos"
            name="Isplaćeno"
            stroke="#78BDB5"
            fill="url(#mint)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="metrics">
        <div>
          Aktivni radnici<strong>{stats.aktivni_radnici}</strong>
        </div>
        <div>
          Odjeljenja<strong>{stats.odjeljenja}</strong>
        </div>
      </div>
    </section>
  );
}
