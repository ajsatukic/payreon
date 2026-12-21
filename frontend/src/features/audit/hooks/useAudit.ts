import { useResource } from "../../../hooks/useResource";
import { auditService } from "../services/audit.service";
import { paymentsService } from "../../payments/services/payments.service";

async function loadAudit() {
  const [logs, payments] = await Promise.all([auditService.list(), paymentsService.list()]);
  return { logs, payments };
}

export function useAudit() {
  return useResource(loadAudit);
}
