import { Check, Minus } from "lucide-react";
import type { Certificate, Flag } from "../../../types/models";
import { DataTable } from "../../../components/ui/DataTable";

function Ability({ value }: { value: Flag }) {
  return (
    <span className={value ? "worker-ability available" : "worker-ability"}>
      {value ? <Check size={14} /> : <Minus size={14} />}
      {value ? "Da" : "Ne"}
    </span>
  );
}

export function WorkerCertificates({ rows }: { rows: Certificate[] }) {
  return (
    <section className="worker-profile-section">
      <h2>Jezici i certifikati</h2>
      <DataTable rows={rows} rowKey={(r) => r.radnik_id + "-" + r.jezik_id} columns={[
        { key: "jezik", label: "Jezik", cell: (r) => <strong>{r.jezik}</strong>, sort: (r) => r.jezik },
        { key: "govori", label: "Govori", cell: (r) => <Ability value={r.govori} /> },
        { key: "pise", label: "Piše", cell: (r) => <Ability value={r.pise} /> },
        { key: "cita", label: "Čita", cell: (r) => <Ability value={r.cita} /> },
      ]} />
    </section>
  );
}
