import { useResource } from "../../../hooks/useResource";
import { catalogsService } from "../../catalogs/services/catalogs.service";
import { workersService } from "../../workers/services/workers.service";

async function loadJobPositions() {
  const [positions, workers] = await Promise.all([
    catalogsService.list("radna-mjesta"),
    workersService.list(),
  ]);
  return { positions, workers };
}

export function useJobPositions() {
  return useResource(loadJobPositions);
}
