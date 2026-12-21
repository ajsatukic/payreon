import type { Payment } from "../../../types/models";
import { DataTable } from "../../../components/ui/DataTable";
import { fullName, money, dateOnly } from "../../../utils/format";
export function PaymentsTable({
  rows,
  search = "",
  pageSize = 10,
}: {
  rows: Payment[];
  search?: string;
  pageSize?: number;
}) {
  return (
    <DataTable
      rows={rows}
      rowKey={(r) => r.id}
      search={search}
      pageSize={pageSize}
      columns={[
        { key: "radnik", label: "Radnik", cell: fullName, sort: fullName },
        {
          key: "redni",
          label: "Broj",
          cell: (r) => r.redni_broj,
          sort: (r) => r.redni_broj,
        },
        {
          key: "datum",
          label: "Datum",
          cell: (r) => dateOnly(r.datum_isplate),
          sort: (r) => r.datum_isplate,
        },
        {
          key: "nacin",
          label: "Način",
          cell: (r) => (r.nacin_isplate === "RUCNA" ? "Ručna" : "Automatska"),
        },
        {
          key: "iznos",
          label: "Iznos",
          cell: (r) => <strong>{money(r.iznos)}</strong>,
          sort: (r) => Number(r.iznos),
        },
      ]}
    />
  );
}
