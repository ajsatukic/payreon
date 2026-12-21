import { HandCoins, Zap, Wallet } from "lucide-react";
import type { Payment } from "../../../types/models";
import { paymentStats, paymentMoney } from "../utils/ledger";

export function PaymentSummary({ rows }: { rows: Payment[] }) {
  const stats=paymentStats(rows);
  return <div className="payment-overview">
    <div className="payment-overview-total"><Wallet size={24}/><div><span>Ukupno u prikazu · {rows.length} isplata</span><strong>{paymentMoney(stats.total)}</strong></div></div>
    <div><span className="payment-summary-icon"><Zap size={19}/></span><div><span>Automatske · {stats.automaticCount}</span><strong>{paymentMoney(stats.automatic)}</strong></div></div>
    <div><span className="payment-summary-icon mint"><HandCoins size={19}/></span><div><span>Ručne · {stats.manualCount}</span><strong>{paymentMoney(stats.manual)}</strong></div></div>
  </div>;
}
