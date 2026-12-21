import type { WorkerInput } from "../../../types/models";
export function validateWorker(v: WorkerInput): string {
  if (!/^[0-9]{13}$/.test(v.jmbg)) return "JMBG mora imati 13 cifara.";
  if (!v.ime.trim() || !v.prezime.trim() || !v.sifra.trim())
    return "Ime, prezime i šifra su obavezni.";
  if (v.ime.length > 50 || v.prezime.length > 50 || v.sifra.length > 20)
    return "Predug tekst.";
  if (!v.odjeljenje_id || !v.radno_mjesto_id)
    return "Odaberite odjeljenje i radno mjesto.";
  if (
    [v.plata, v.stimulacija].some(
      (x) =>
        String(x).trim() === "" ||
        !Number.isFinite(Number(x)) ||
        Number(x) < 0 ||
        Number(x) > 9999999999.99,
    )
  )
    return "Neispravan novčani iznos.";
  return "";
}
