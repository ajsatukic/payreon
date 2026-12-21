import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Download, ArrowUpRight } from "lucide-react";
import type { Report } from "../../../types/models";
import type { Range } from "../types/report.types";
import { DataTable } from "../../../components/ui/DataTable";
import { fullName } from "../../../utils/format";
import { reportDate, reportMoney } from "../utils/report";

export function ReportPayments({ report, range, scope }: { report: Report; range: Range; scope: { department: string; worker: string } }) {
  const rows = report.isplate;
  const [search, setSearch] = useState("");
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  async function exportExcel() {
    setExporting(true);
    setExportError("");
    try {
      const { downloadExcel } = await import("../utils/exportExcel");
      await downloadExcel(report, range, scope);
    } catch {
      setExportError("Excel izvještaj nije preuzet. Pokušaj ponovo.");
    } finally {
      setExporting(false);
    }
  }
  const visible = rows.filter((p) => [
    fullName(p), p.redni_broj, p.datum_isplate, reportDate(p.datum_isplate),
    p.nacin_isplate === "RUCNA" ? "Ručna" : "Automatska", p.iznos, reportMoney(p.iznos),
  ].join(" ").toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <section className="report-payments">
      <div className="report-payment-heading">
        <h2>Detaljna evidencija <span>{visible.length}</span></h2>
        <div className="report-payment-tools">
          <div className="report-search">
            <Search size={15} aria-hidden="true" />
            <input aria-label="Pretraga isplata izvještaja" placeholder="Pretraži isplate…" value={search}
              onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button type="button" className="report-export" disabled={exporting}
            title="Preuzmi Excel izvještaj" onClick={() => void exportExcel()}>
            <Download size={15} /> {exporting ? "Priprema…" : "Excel"}
          </button>
        </div>
      </div>
      {exportError && <p className="error" role="alert">{exportError}</p>}
      <DataTable rows={visible} rowKey={(p) => p.id} pageSize={10} columns={[
        { key: "radnik", label: "Radnik", sort: fullName, cell: (p) => (
          <Link className="report-worker-link" to={"/radnici/" + p.radnik_id}>{fullName(p)}<ArrowUpRight size={13}/></Link>
        ) },
        { key: "broj", label: "Broj", cell: (p) => p.redni_broj, sort: (p) => p.redni_broj },
        { key: "datum", label: "Datum", cell: (p) => reportDate(p.datum_isplate), sort: (p) => p.datum_isplate },
        { key: "nacin", label: "Način isplate", cell: (p) => (
          <span className={p.nacin_isplate === "RUCNA" ? "report-method-tag manual" : "report-method-tag"}>
            {p.nacin_isplate === "RUCNA" ? "Ručna" : "Automatska"}
          </span>
        ) },
        { key: "iznos", label: "Iznos", cell: (p) => <strong>{reportMoney(p.iznos)}</strong>, sort: (p) => Number(p.iznos) },
      ]} />
    </section>
  );
}
