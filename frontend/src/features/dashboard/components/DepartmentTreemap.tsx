import type { Catalog, Worker, Payment } from "../../../types/models";
import { money } from "../../../utils/format";
import { departmentShares } from "../utils/statistics";

export function DepartmentTreemap({
  payments, workers, departments,
}: {
  payments: Payment[];
  workers: Worker[];
  departments: Catalog[];
}) {
  const shares = departmentShares(payments, workers, departments);
  const max = shares[0]?.amount ?? 0;

  return (
    <section className="panel department-panel">
      <small>ORGANIZACIJA</small>
      <h2>Raspodjela troškova</h2>
      <p>Udio ukupnih isplata po odjeljenju.</p>

      <div className="department-list">
        {shares.map((department, index) => (
          <div className="department-row" key={department.name}
            title={department.name + ": " + money(department.amount)}
          >
            <div className="department-label">
              <span>{department.name}</span>
              <strong>{department.percentage.toFixed(1)}%</strong>
            </div>

            <div className="department-track">
              <div className="department-fill" style={{
                width: max ? (department.amount / max) * 100 + "%" : "0%",
                background: index === 0 ? "#344F6A" : "#78BDB5",
              }} />
            </div>
          </div>
        ))}
      </div>
      <small className="department-note">
        Sve isplate · prema trenutnom odjeljenju radnika.
        Trake su skalirane prema najvećem iznosu.
      </small>
    </section>
  );
}
