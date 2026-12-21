import type { Payment } from "../../../types/models";
import { PaymentsTable } from "../../payments/components/PaymentsTable";
import { Link } from "react-router-dom";
export function RecentTransactions({ payments }: { payments: Payment[] }) {
  return (
    <section className="panel">
      <div className="toolbar">
        <h2>Posljednje transakcije</h2>
        <Link to="/isplate">Sve isplate ↗</Link>
      </div>
      <PaymentsTable rows={payments.slice(0, 5)} />
    </section>
  );
}
