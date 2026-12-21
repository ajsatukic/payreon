import { useResource } from "../../../hooks/useResource";
import { catalogsService } from "../../catalogs/services/catalogs.service";
import { certificatesService } from "../../certificates/services/certificates.service";

async function loadLanguages() {
  const [languages, certificates] = await Promise.all([
    catalogsService.list("jezici"),
    certificatesService.list(),
  ]);
  return { languages, certificates };
}

export function useLanguages() {
  return useResource(loadLanguages);
}
