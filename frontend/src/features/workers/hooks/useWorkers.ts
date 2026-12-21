import { useResource } from "../../../hooks/useResource";
import { workersService } from "../services/workers.service";
import { catalogsService } from "../../catalogs/services/catalogs.service";
async function loadWorkers() {
  const [workers, departments, jobs] = await Promise.all([
    workersService.list(),
    catalogsService.list("odjeljenja"),
    catalogsService.list("radna-mjesta"),
  ]);
  return { workers, departments, jobs };
}
export function useWorkers() {
  return useResource(loadWorkers);
}
