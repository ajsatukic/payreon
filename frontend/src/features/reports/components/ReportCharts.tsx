import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Payment } from "../../../types/models";
import type { Range } from "../types/report.types";
import { paymentBreakdown, reportMoney, reportTrend } from "../utils/report";

export function ReportCharts({ payments, range }: { payments: Payment[]; range: Range }) {
  const trend = reportTrend(payments, range);
  const breakdown = paymentBreakdown(payments);
  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);
  return (
    <div className="report-charts">
      <section className="report-trend">
        <div className="report-chart-heading">
          <h2>Tok isplata</h2>
          <span>{trend.mode === "day" ? "Po danima" : trend.mode === "month" ? "Po mjesecima" : "Po godinama"}</span>
        </div>
        <div className="report-chart-legend">
          {breakdown.map((item) => <span key={item.method}><i style={{ background: item.color }} />{item.name}</span>)}
        </div>
        <ResponsiveContainer width="100%" height={225}>
          <BarChart data={trend.buckets} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="#e3ebef" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="label" minTickGap={16} axisLine={false} tickLine={false} fontSize={11} />
            <YAxis width={58} axisLine={false} tickLine={false} fontSize={11}
              tickFormatter={(v) => Number(v) >= 1000 ? Number(v) / 1000 + "k" : String(v)} />
            <Tooltip formatter={(v) => reportMoney(Number(v))} />
            <Bar dataKey="automatic" name="Automatske" stackId="isplate" fill="#344F6A" maxBarSize={34} />
            <Bar dataKey="manual" name="Ručne" stackId="isplate" fill="#78BDB5" maxBarSize={34} radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>
      <section className="report-breakdown">
        <div className="report-chart-heading"><h2>Način isplate</h2><span>Udio po iznosu</span></div>
        <div className="report-share-track" aria-hidden="true">
          {breakdown.map((item) => <div key={item.method} style={{
            width: (total ? item.amount / total * 100 : 0) + "%", background: item.color,
          }} />)}
        </div>
        {breakdown.map((item) => (
          <div className="report-method" key={item.method}>
            <div><span><i style={{ background: item.color }} />{item.name}</span><strong>{reportMoney(item.amount)}</strong></div>
            <div><small>{item.count} isplata</small><span>{total ? (item.amount / total * 100).toFixed(1).replace(".", ",") : "0"}%</span></div>
          </div>
        ))}
        {!payments.length && <p className="report-empty-note">Nema isplata za odabrani period.</p>}
      </section>
    </div>
  );
}
