import type { Audit, Payment } from "../../../types/models";

export type CalendarMode = "payment" | "audit";
export type AuditEntry = { log: Audit; payment?: Payment; day: string };

export const months = ["Januar", "Februar", "Mart", "April", "Maj", "Juni", "Juli", "August", "Septembar", "Oktobar", "Novembar", "Decembar"];
export const weekdays = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"];

export function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

export function dateLabel(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return day + ". " + months[month - 1].toLowerCase() + " " + year + ".";
}

export function monthStart(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function moveMonth(date: Date, offset: number) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

// Sedmica počinje ponedjeljkom. Uključujemo i susjedne dane.
export function calendarDays(month: Date) {
  const first = monthStart(month);
  const offset = (first.getDay() + 6) % 7;
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells = Math.ceil((offset + count) / 7) * 7;
  return Array.from({ length: cells }, (_, index) => {
    const date = new Date(first.getFullYear(), first.getMonth(), 1 - offset + index);
    return { key: dateKey(date), day: date.getDate(), inMonth: date.getMonth() === first.getMonth(), weekend: index % 7 >= 5 };
  });
}

export function joinEntries(logs: Audit[], payments: Payment[], mode: CalendarMode) {
  const byId = new Map(payments.map((payment) => [payment.id, payment]));
  return logs.map((log): AuditEntry => {
    const payment = byId.get(log.isplata_id);
    const timestamp = mode === "payment" ? payment?.datum_isplate : log.vrijeme_operacije;
    return { log, payment, day: timestamp?.slice(0, 10) ?? "" };
  });
}

export function groupDays(entries: AuditEntry[]) {
  const result: Record<string, AuditEntry[]> = {};
  for (const entry of entries) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.day)) continue;
    if (!result[entry.day]) result[entry.day] = [];
    result[entry.day].push(entry);
  }
  return result;
}

export function operationLabel(operation: string) {
  if (operation === "INSERT") return "Unos";
  if (operation === "UPDATE") return "Izmjena";
  if (operation === "DELETE") return "Brisanje";
  return operation;
}

export function sumInserts(entries: AuditEntry[]) {
  return entries.reduce((sum, entry) => sum + (entry.log.operacija === "INSERT" ? Number(entry.log.iznos) : 0), 0);
}

export function selectedEntries(entries: AuditEntry[], search: string) {
  const term = search.trim().toLowerCase();
  return entries.filter(({ log, payment }) => !term ||
    [String(log.isplata_id), payment ? payment.ime + " " + payment.prezime : "", operationLabel(log.operacija)]
      .some((value) => value.toLowerCase().includes(term)))
    .sort((a, b) => b.log.vrijeme_operacije.localeCompare(a.log.vrijeme_operacije) || b.log.id - a.log.id);
}
