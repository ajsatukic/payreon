import type { Money, Payment } from "../../../types/models";

const months = ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun",
  "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];

export function profileMoney(value: Money) {
  return Number(value).toLocaleString("de-DE", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }) + " KM";
}

export function profileDate(value: string) {
  const [year, month, day] = value.slice(0, 10).split("-");
  return day && month && year ? day + "." + month + "." + year + "." : "—";
}

export function paymentTrend(payments: Payment[]) {
  return Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - 5 + i);
    const key = date.getFullYear() + "-" +
      String(date.getMonth() + 1).padStart(2, "0");
    return {
      mjesec: months[date.getMonth()],
      iznos: payments.filter((p) => p.datum_isplate.startsWith(key))
        .reduce((sum, p) => sum + Number(p.iznos), 0),
    };
  });
}
