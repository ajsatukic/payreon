import { api } from "../../../api/client";
import type { Worker, WorkerInput } from "../../../types/models";
export const workersService = {
  list: () => api<Worker[]>("/radnici"),
  get: (id: number) => api<Worker>("/radnici/" + id),
  create: (data: WorkerInput) => api<Worker>("/radnici", "POST", data),
  update: (id: number, data: WorkerInput & { aktivan: boolean }) =>
    api<unknown>("/radnici/" + id, "PUT", data),
  remove: (id: number) => api<unknown>("/radnici/" + id, "DELETE"),
  total: (id: number, od: string, doDate: string) =>
    api<{ ukupno: string | number }>(
      `/radnici/${id}/ukupno?od=${od}&do=${doDate}`,
    ),
};
