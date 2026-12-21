import { api } from "../../../api/client";
import type { Certificate, CertificateInput } from "../../../types/models";
export const certificatesService = {
  list: (workerId?: number) =>
    api<Certificate[]>(
      "/certifikati" + (workerId ? "?radnik_id=" + workerId : ""),
    ),
  save: (data: CertificateInput, edit: boolean) =>
    api<unknown>(
      "/certifikati" + (edit ? "/" + data.radnik_id + "/" + data.jezik_id : ""),
      edit ? "PUT" : "POST",
      data,
    ),
  remove: (r: Certificate) =>
    api<unknown>("/certifikati/" + r.radnik_id + "/" + r.jezik_id, "DELETE"),
};
