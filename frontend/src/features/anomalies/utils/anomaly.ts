import type { Anomaly } from "../../../types/models";
import { fullName } from "../../../utils/format";

export type StatusFilter = "open" | "resolved" | "all";
export type SeverityFilter = "" | "VISOKA" | "SREDNJA" | "NISKA";
export const anomalyTypes = [
  { value: "EKSTREMNA_ISPLATA", label: "Ekstremna isplata" },
  { value: "NEDOSTAJE_ISPLATA", label: "Nedostaje isplata" },
  { value: "NULTA_PLATA", label: "Nulta plata" },
];
const severityOrder: Record<string, number> = { VISOKA: 3, SREDNJA: 2, NISKA: 1 };

export function anomalyType(value: string) {
  return anomalyTypes.find((item) => item.value === value)?.label ?? value;
}

export function severityLabel(value: string) {
  return ({ VISOKA: "Visoka", SREDNJA: "Srednja", NISKA: "Niska" } as Record<string, string>)[value] ?? value;
}

export function severityClass(value: string) {
  return value === "VISOKA" ? "high" : value === "SREDNJA" ? "medium" : value === "NISKA" ? "low" : "unknown";
}

export function anomalyDate(value: string) {
  const [year, month, day] = value.slice(0, 10).split("-");
  const time = value.slice(11, 16);
  return day && month && year ? day + "." + month + "." + year + "." + (time ? " · " + time : "") : "—";
}

export function anomalyStats(rows: Anomaly[]) {
  const open = rows.filter((a) => !a.rijesena);
  return {
    total: rows.length,
    open: open.length,
    resolved: rows.length - open.length,
    high: open.filter((a) => a.ozbiljnost === "VISOKA").length,
    medium: open.filter((a) => a.ozbiljnost === "SREDNJA").length,
    low: open.filter((a) => a.ozbiljnost === "NISKA").length,
  };
}

export function filterAnomalies(rows: Anomaly[], status: StatusFilter, severity: SeverityFilter, type: string, search: string) {
  const term = search.trim().toLowerCase();
  return rows.filter((a) =>
    (status === "all" || (status === "open" ? !a.rijesena : Boolean(a.rijesena))) &&
    (!severity || a.ozbiljnost === severity) &&
    (!type || a.tip === type) &&
    [fullName(a), anomalyType(a.tip), a.opis, a.id, a.isplata_id ?? "", severityLabel(a.ozbiljnost)]
      .join(" ").toLowerCase().includes(term)
  ).sort((a, b) => Number(Boolean(a.rijesena)) - Number(Boolean(b.rijesena)) ||
    (severityOrder[b.ozbiljnost] ?? 0) - (severityOrder[a.ozbiljnost] ?? 0) ||
    b.datum_detekcije.localeCompare(a.datum_detekcije) || b.id - a.id);
}
