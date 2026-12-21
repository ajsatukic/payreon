import type { Certificate, Flag } from "../../../types/models";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { DataTable } from "../../../components/ui/DataTable";
import { fullName } from "../../../utils/format";
import { LanguageFlag } from "../../languages/components/LanguageFlag";

function Ability({ value }: { value: Flag }) {
  return (
    <span className={value ? "certificate-ability yes" : "certificate-ability"} role="img" aria-label={value ? "Da" : "Ne"}>
      {value ? <Check size={15} aria-hidden="true" /> : <Minus size={15} aria-hidden="true" />}
    </span>
  );
}

export function CertificatesTable({ rows, search = "", actions, admin = false }: {
  rows: Certificate[];
  search?: string;
  actions?: (r: Certificate) => ReactNode;
  admin?: boolean;
}) {
  return (
    <DataTable rows={rows} rowKey={(r) => r.radnik_id + "-" + r.jezik_id}
      search={search} actions={actions} columns={[
        { key: "radnik", label: "Radnik", sort: fullName, cell: (r) => {
          const name = <>
            <span className="certificate-initials" aria-hidden="true">{r.ime.charAt(0)}{r.prezime.charAt(0)}</span>
            {fullName(r)}
          </>;
          return admin
            ? <Link to={"/radnici/" + r.radnik_id} className="certificate-person">{name}<ArrowUpRight size={13} /></Link>
            : <span className="certificate-person">{name}</span>;
        } },
        { key: "jezik", label: "Jezik", sort: (r) => r.jezik, cell: (r) => (
          <span className="certificate-language"><LanguageFlag name={r.jezik} />{r.jezik}</span>
        ) },
        { key: "g", label: "Govori", cell: (r) => <Ability value={r.govori} /> },
        { key: "p", label: "Piše", cell: (r) => <Ability value={r.pise} /> },
        { key: "c", label: "Čita", cell: (r) => <Ability value={r.cita} /> },
      ]} />
  );
}
