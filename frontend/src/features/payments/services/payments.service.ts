import { api } from "../../../api/client";
import type { Payment, PaymentInput } from "../../../types/models";
export const paymentsService = {
  list: (workerId?: number) =>
    api<Payment[]>("/isplate" + (workerId ? "?radnik_id=" + workerId : "")),
  create: (input: PaymentInput) => api<unknown>("/isplate", "POST", input),
  generate: (period: string) =>
    api<unknown>(
      "/isplate/generisi?period=" + encodeURIComponent(period + "-01"),
      "POST",
    ),
};
