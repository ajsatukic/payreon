import { api } from "../../../api/client";
import type { Audit } from "../../../types/models";
export const auditService = { list: () => api<Audit[]>("/isplate/log") };
