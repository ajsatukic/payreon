import { useState } from "react";
import { LayoutGrid, Wallet, Languages } from "lucide-react";
import type { Worker, Payment, Certificate, Money } from "../../../types/models";
import { WorkerProfileHeader } from "./WorkerProfileHeader";
import { WorkerDetails } from "./WorkerDetails";
import { WorkerFinancialOverview } from "./WorkerFinancialOverview";
import { WorkerPaymentHistory } from "./WorkerPaymentHistory";
import { WorkerCertificates } from "./WorkerCertificates";
import "../../../styles/worker-profile.css";

type Tab = "overview" | "payments" | "certificates";

export function WorkerProfile({ worker, payments, certificates, total }: {
  worker: Worker; payments: Payment[]; certificates: Certificate[]; total: Money;
}) {
  const [tab, setTab] = useState<Tab>("overview");
  const tabs = [
    { id: "overview" as const, label: "Pregled", icon: LayoutGrid },
    { id: "payments" as const, label: "Isplate", icon: Wallet, count: payments.length },
    { id: "certificates" as const, label: "Jezici i certifikati", icon: Languages, count: certificates.length },
  ];

  return (
    <div className="worker-profile">
      <WorkerProfileHeader worker={worker} total={total} />
      <nav className="worker-profile-nav" aria-label="Sekcije profila">
        {tabs.map(({ id, label, icon: Icon, count }) => (
          <button type="button" key={id} aria-pressed={tab === id}
            className={tab === id ? "active" : ""} onClick={() => setTab(id)}>
            <Icon size={16} /> {label}
            {count !== undefined && <span>{count}</span>}
          </button>
        ))}
      </nav>
      <div className="worker-tab-content" key={tab}>
        {tab === "overview" && (
          <div className="worker-overview-grid">
            <WorkerDetails worker={worker} />
            <WorkerFinancialOverview worker={worker} payments={payments} />
          </div>
        )}
        {tab === "payments" && <WorkerPaymentHistory rows={payments} />}
        {tab === "certificates" && <WorkerCertificates rows={certificates} />}
      </div>
    </div>
  );
}
