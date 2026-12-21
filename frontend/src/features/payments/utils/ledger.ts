import type { Payment, Worker } from "../../../types/models";

const months = ["Januar", "Februar", "Mart", "April", "Maj", "Juni", "Juli", "August", "Septembar", "Oktobar", "Novembar", "Decembar"];

export function periodLabel(value: string) {
  const [year, month] = value.split("-");
  return months[Number(month) - 1] + " " + year + ".";
}
export function paymentDate(value: string) {
  return value.slice(0, 10).split("-").reverse().join(".") + ".";
}
export function paymentMoney(value: number | string) {
  return Number(value).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " KM";
}
export function monthOptions(rows: Payment[], field: "datum_isplate" | "obracunski_period") {
  return Array.from(new Set(rows.map(row => row[field]?.slice(0, 7)).filter((value): value is string => Boolean(value))))
    .sort().reverse().map(value => ({ value, label: periodLabel(value) }));
}
export type LedgerFilters = { search: string; method: string; date: string; period: string };
export function filterPayments(rows: Payment[], filters: LedgerFilters) {
  const term = filters.search.trim().toLowerCase();
  return rows.filter(row =>
    (!term || (row.ime + " " + row.prezime + " " + row.redni_broj).toLowerCase().includes(term))
    && (!filters.method || row.nacin_isplate === filters.method)
    && (!filters.date || row.datum_isplate.startsWith(filters.date + "-"))
    && (!filters.period || row.obracunski_period?.startsWith(filters.period + "-")));
}
export function paymentStats(rows: Payment[]) {
  return rows.reduce((stats, row) => {
    const value = Number(row.iznos);
    stats.total += value;
    if (row.nacin_isplate === "AUTOMATSKA") { stats.automatic += value; stats.automaticCount++; }
    else { stats.manual += value; stats.manualCount++; }
    return stats;
  }, { total: 0, automatic: 0, manual: 0, automaticCount: 0, manualCount: 0 });
}
export function monthlyPreview(workers: Worker[], payments: Payment[], period: string) {
  const [year, month] = period.split("-").map(Number);
  const lastDay = period + "-" + String(new Date(year, month, 0).getDate()).padStart(2, "0");
  const eligible = workers.filter(w => w.aktivan && w.datum_zaposlenja.slice(0, 10) <= lastDay && Number(w.bruto) > 0);
  const existing = new Set(payments.filter(p => p.obracunski_period?.startsWith(period + "-")).map(p => p.radnik_id));
  const pending = eligible.filter(w => !existing.has(w.id));
  return { eligible: eligible.length, existing: eligible.length - pending.length, pending,
    amount: pending.reduce((sum, w) => sum + Number(w.bruto), 0) };
}
