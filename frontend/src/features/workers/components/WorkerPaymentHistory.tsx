import { useState } from "react";
import { Search } from "lucide-react";
import type { Payment } from "../../../types/models";
import { DataTable } from "../../../components/ui/DataTable";
import { profileDate, profileMoney } from "../utils/profile";

export function WorkerPaymentHistory({ rows }: { rows: Payment[] }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const visible = rows.filter((p) => {
    const text = [
      p.redni_broj, p.datum_isplate, profileDate(p.datum_isplate),
      p.iznos, profileMoney(p.iznos),
      p.nacin_isplate === "RUCNA" ? "Ručna" : "Automatska",
      p.obracunski_period ?? "",
    ].join(" ").toLowerCase();
    return (!type || p.nacin_isplate === type) && text.includes(search.trim().toLowerCase());
  })
    .sort((a, b) => b.datum_isplate.localeCompare(a.datum_isplate));

  return (
    <section className="worker-profile-section">
      <h2>Historija isplata</h2>
      <div className="worker-history-tools">
        <div className="worker-history-search">
          <Search size={16} />
          <input aria-label="Pretraži isplate" placeholder="Pretraži isplate…" value={search}
            onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="worker-filter-group" aria-label="Način isplate">
          {[["", "Sve"], ["AUTOMATSKA", "Automatske"], ["RUCNA", "Ručne"]].map(([value, label]) => (
            <button key={value} type="button" aria-pressed={type === value}
              onClick={() => setType(value)}>{label}</button>
          ))}
        </div>
      </div>
      <DataTable rows={visible} rowKey={(p) => p.id} columns={[
        { key: "broj", label: "Broj isplate", cell: (p) => p.redni_broj, sort: (p) => p.redni_broj },
        { key: "datum", label: "Datum", cell: (p) => profileDate(p.datum_isplate), sort: (p) => p.datum_isplate },
        { key: "nacin", label: "Način isplate", cell: (p) => <span className="worker-payment-type">{p.nacin_isplate === "RUCNA" ? "Ručna" : "Automatska"}</span> },
        { key: "period", label: "Obračunski period", cell: (p) => p.obracunski_period ? profileDate(p.obracunski_period) : "—" },
        { key: "iznos", label: "Iznos", cell: (p) => <strong>{profileMoney(p.iznos)}</strong>, sort: (p) => Number(p.iznos) },
      ]} />
    </section>
  );
}
