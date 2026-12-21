import { api } from "../../../api/client";
import type { Anomaly } from "../../../types/models";
export const anomaliesService = {
  list: () => api<Anomaly[]>("/anomalije"),
  scan: () => api<unknown>("/anomalije/provjeri", "POST"),
  resolve: (id: number) =>
    api<unknown>("/anomalije/" + id + "/rijesi", "PATCH"),
};
