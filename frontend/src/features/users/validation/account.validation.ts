import type { AccountInput } from "../../../types/models";
export function validateAccount(v: AccountInput) {
  if (!v.korisnicko_ime.trim() || v.korisnicko_ime.length > 50)
    return "Neispravno korisničko ime.";
  if (v.lozinka.length < 10 || v.lozinka.length > 128)
    return "Lozinka mora imati 10–128 znakova.";
  if (v.uloga === "RADNIK" && !v.radnik_id) return "Odaberite radnika.";
  return "";
}
