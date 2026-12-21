import type { Money, Payment } from "../../../types/models";
import type { Range, PeriodPreset } from "../types/report.types";

const months = ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];

function localDate(date: Date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

export function presetDates(preset: Exclude<PeriodPreset, "custom">, now = new Date()) {
  const year = now.getFullYear();
  const month = now.getMonth();
  if (preset === "previous") {
    return { od: localDate(new Date(year, month - 1, 1)), do: localDate(new Date(year, month, 0)) };
  }
  return { od: localDate(new Date(year, preset === "year" ? 0 : month, 1)), do: localDate(now) };
}

export function reportMoney(value: Money) {
  return Number(value).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " KM";
}

export function reportDate(value: string) {
  const [year, month, day] = value.slice(0, 10).split("-");
  return day && month && year ? day + "." + month + "." + year + "." : "—";
}

export function paymentBreakdown(payments: Payment[]) {
  return (["AUTOMATSKA", "RUCNA"] as const).map((method) => {
    const rows = payments.filter((p) => p.nacin_isplate === method);
    return {
      method,
      name: method === "AUTOMATSKA" ? "Automatske" : "Ručne",
      color: method === "AUTOMATSKA" ? "#344F6A" : "#78BDB5",
      count: rows.length,
      amount: rows.reduce((sum, p) => sum + Number(p.iznos), 0),
    };
  });
}

export function reportTrend(payments: Payment[], range: Range) {
  const start = new Date(range.od + "T00:00:00Z");
  const end = new Date(range.do + "T00:00:00Z");
  const days = (end.getTime() - start.getTime()) / 86400000 + 1;
  const monthCount = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth() + 1;
  const mode = days <= 31 ? "day" : monthCount <= 24 ? "month" : "year";
  const length = mode === "day" ? 10 : mode === "month" ? 7 : 4;
  const groups = new Map<string, { automatic: number; manual: number }>();
  for (const payment of payments) {
    const key = payment.datum_isplate.slice(0, length);
    const group = groups.get(key) ?? { automatic: 0, manual: 0 };
    if (payment.nacin_isplate === "AUTOMATSKA") group.automatic += Number(payment.iznos);
    else group.manual += Number(payment.iznos);
    groups.set(key, group);
  }
  const buckets = [];
  const date = new Date(start);
  if (mode !== "day") date.setUTCDate(1);
  if (mode === "year") date.setUTCMonth(0);
  while (date <= end) {
    const key = date.toISOString().slice(0, length);
    const label = mode === "day" ? key.slice(8) + "." + key.slice(5, 7) + "."
      : mode === "month" ? months[date.getUTCMonth()] + " " + key.slice(2, 4) : key;
    buckets.push({ label, ...(groups.get(key) ?? { automatic: 0, manual: 0 }) });
    if (mode === "day") date.setUTCDate(date.getUTCDate() + 1);
    else if (mode === "month") date.setUTCMonth(date.getUTCMonth() + 1);
    else date.setUTCFullYear(date.getUTCFullYear() + 1);
  }
  return { buckets, mode };
}
