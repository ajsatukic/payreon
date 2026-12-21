import { api } from "../../../api/client";
import type { Catalog, CatalogKind } from "../../../types/models";
export const catalogsService = {
  list: (kind: CatalogKind) => api<Catalog[]>("/katalozi/" + kind),
  save: (kind: CatalogKind, data: Omit<Catalog, "id">, id?: number) =>
    api<unknown>(
      "/katalozi/" + kind + (id ? "/" + id : ""),
      id ? "PUT" : "POST",
      data,
    ),
  remove: (kind: CatalogKind, id: number) =>
    api<unknown>("/katalozi/" + kind + "/" + id, "DELETE"),
};
