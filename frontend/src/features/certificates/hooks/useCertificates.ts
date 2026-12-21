import { useCallback } from "react";
import { useResource } from "../../../hooks/useResource";
import { certificatesService } from "../services/certificates.service";
import { workersService } from "../../workers/services/workers.service";
import { catalogsService } from "../../catalogs/services/catalogs.service";

export function useCertificates(admin: boolean) {
  return useResource(useCallback(async () => {
    const [rows, workers, languages] = await Promise.all([
      certificatesService.list(),
      admin ? workersService.list() : Promise.resolve([]),
      admin ? catalogsService.list("jezici") : Promise.resolve([]),
    ]);
    return { rows, workers, languages };
  }, [admin]));
}
