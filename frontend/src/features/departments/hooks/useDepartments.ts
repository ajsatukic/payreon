import { useResource } from "../../../hooks/useResource";
import { catalogsService } from "../../catalogs/services/catalogs.service";
import { workersService } from "../../workers/services/workers.service";

async function loadDepartments() {
  const [departments, workers] = await Promise.all([
    catalogsService.list("odjeljenja"),
    workersService.list(),
  ]);
  return { departments, workers };
}

export function useDepartments() {
  return useResource(loadDepartments);
}
