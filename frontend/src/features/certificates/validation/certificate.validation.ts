import type { CertificateInput } from "../../../types/models";
export function validateCertificate(v: CertificateInput) {
  if (!v.radnik_id || !v.jezik_id) return "Odaberite radnika i jezik.";
  if (!v.govori && !v.pise && !v.cita)
    return "Odaberite najmanje jednu sposobnost.";
  return "";
}
