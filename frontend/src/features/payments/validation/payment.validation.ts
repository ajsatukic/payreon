import type { PaymentInput } from "../../../types/models";
export function validatePayment(data: PaymentInput) {
  if (!data.radnik_id) return "Odaberite radnika.";
  if (!data.datum_isplate) return "Unesite datum.";
  if (
    !Number.isFinite(Number(data.iznos)) ||
    Number(data.iznos) <= 0 ||
    Number(data.iznos) > 9999999999.99
  )
    return "Iznos mora biti pozitivan i u dozvoljenom rasponu.";
  return "";
}
