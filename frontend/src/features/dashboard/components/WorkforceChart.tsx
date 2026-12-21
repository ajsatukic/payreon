import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import type { Worker } from "../../../types/models";
export function WorkforceChart({ workers }: { workers: Worker[] }) {
  const regular = workers.filter((r) => r.tip_zaposlenja === "REDOVAN").length;
  return (
    <section className="panel mint">
      <small>RADNA SNAGA</small>
      <h2>Struktura zaposlenih</h2>
      <div className="donut">
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={[
                { name: "Redovni", value: regular },
                { name: "Konsultanti", value: workers.length - regular },
              ]}
              dataKey="value"
              innerRadius={48}
              outerRadius={65}
              paddingAngle={4}
            >
              <Cell fill="#344F6A" />
              <Cell fill="#78BDB5" />
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div>
          <strong>{workers.length}</strong>
          <small>radnika</small>
        </div>
      </div>
      <p>
        Redovni {regular} · Konsultanti {workers.length - regular}
      </p>
    </section>
  );
}
