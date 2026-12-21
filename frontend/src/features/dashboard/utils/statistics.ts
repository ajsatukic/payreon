import type { Payment, Worker, Catalog } from "../../../types/models";
import { sum } from "../../../utils/format";

const months = [
  "Jan", "Feb", "Mar", "Apr", "Maj", "Jun",
  "Jul", "Aug", "Sep", "Okt", "Nov", "Dec",
];

export function monthlyPayments(payments: Payment[], numberOfMonths = 6) {
  return Array.from({ length: numberOfMonths }, (_, i) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - numberOfMonths + 1 + i);

    const key = date.getFullYear() + "-" +
      String(date.getMonth() + 1).padStart(2, "0");

    const rows = payments.filter((p) =>
      p.datum_isplate.startsWith(key)
    );

    return {
      m: months[date.getMonth()],
      iznos: sum(rows),
      automatske: sum(rows.filter(
        (p) => p.nacin_isplate === "AUTOMATSKA"
      )),
      rucne: sum(rows.filter(
        (p) => p.nacin_isplate === "RUCNA"
      )),
    };
  });
}

export function departmentShares(
  payments: Payment[],
  workers: Worker[],
  departments: Catalog[],
) {
  const total = sum(payments);

  return departments.map((department) => {
    const amount = sum(payments.filter((p) =>
      workers.find((w) => w.id === p.radnik_id)?.odjeljenje_id
        === department.id
    ));

    return {
      name: department.naziv,
      amount,
      percentage: total ? amount / total * 100 : 0,
    };
  }).sort((a, b) => b.amount - a.amount);
}
