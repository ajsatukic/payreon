import type { Payment, Money } from "../types/models";
export const money = (v: Money | null | undefined) =>
  Number(v ?? 0).toLocaleString("bs-BA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " KM";
export const today = () => new Date().toLocaleDateString("sv-SE");
export const month = () => today().slice(0, 7);
export const fullName = (r: { ime: string; prezime: string }) =>
  r.ime + " " + r.prezime;
export const dateOnly = (v: string) => v.slice(0, 10);
export const sum = (rows: Payment[]) =>
  rows.reduce((s, r) => s + Number(r.iznos), 0);
export const errorMessage = (e: unknown) =>
  e instanceof Error ? e.message : "Došlo je do greške.";
export const previousMonth = () => {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - 1);
  return d.toLocaleDateString("sv-SE").slice(0, 7);
};
