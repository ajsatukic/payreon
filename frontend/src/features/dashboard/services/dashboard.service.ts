import { api } from "../../../api/client";
import type { Dashboard } from "../../../types/models";
import { workersService } from "../../workers/services/workers.service";
import { paymentsService } from "../../payments/services/payments.service";
import { catalogsService } from "../../catalogs/services/catalogs.service";
export async function loadDashboard() {
  const [stats, workers, payments, departments] = await Promise.all([
    api<Dashboard>("/dashboard"),
    workersService.list(),
    paymentsService.list(),
    catalogsService.list("odjeljenja"),
  ]);
  return { stats, workers, payments, departments };
}
