import { useCallback } from "react";
import { useResource } from "../../../hooks/useResource";
import { paymentsService } from "../services/payments.service";
import { workersService } from "../../workers/services/workers.service";

export function usePayments(admin: boolean) {
  const load = useCallback(async () => {
    const [payments, workers] = await Promise.all([
      paymentsService.list(), admin ? workersService.list() : Promise.resolve([]),
    ]);
    return { payments, workers };
  }, [admin]);
  return useResource(load);
}
