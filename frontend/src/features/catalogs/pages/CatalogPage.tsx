import { useState, useCallback } from "react";
import type { Catalog, CatalogKind } from "../../../types/models";
import { catalogsService } from "../services/catalogs.service";
import { useResource } from "../../../hooks/useResource";
import { useMutation } from "../../../hooks/useMutation";
import { Feedback } from "../../../components/ui/Feedback";
import { DataTable } from "../../../components/ui/DataTable";
import { Toolbar } from "../../../components/common/Toolbar";
import { RowActions } from "../../../components/common/RowActions";
import { CatalogForm } from "../components/CatalogForm";
export function CatalogPage({ kind }: { kind: CatalogKind }) {
  const catalogQuery = useResource(useCallback(() => catalogsService.list(kind), [kind])),
    mutation = useMutation();
  const [search, setSearch] = useState(""),
    [editing, setEditing] = useState<Catalog | null | undefined>(undefined);
  return (
    <section className="panel">
      <Feedback
        loading={catalogQuery.loading}
        error={catalogQuery.error || mutation.error}
        notice={mutation.notice}
      />
      <Toolbar search={search} onSearch={setSearch}>
        <button
          className="primary"
          onClick={() => {
            mutation.clear();
            setEditing(null);
          }}
        >
          + Dodaj
        </button>
      </Toolbar>
      <DataTable
        rows={catalogQuery.data ?? []}
        rowKey={(r) => r.id}
        search={search}
        columns={[
          {
            key: "sifra",
            label: "Šifra",
            cell: (r) => r.sifra,
            sort: (r) => r.sifra,
          },
          {
            key: "naziv",
            label: "Naziv",
            cell: (r) => r.naziv,
            sort: (r) => r.naziv,
          },
        ]}
        actions={(r) => (
          <RowActions
            onEdit={() => {
              mutation.clear();
              setEditing(r);
            }}
            onDelete={() =>
              void mutation.run(() => catalogsService.remove(kind, r.id))
            }
          />
        )}
      />
      {editing !== undefined && (
        <CatalogForm
          item={editing}
          onClose={() => setEditing(undefined)}
          onSave={(value) =>
            mutation.run(
              () => catalogsService.save(kind, value, editing?.id),
              () => setEditing(undefined),
            )
          }
          busy={mutation.busy}
          error={mutation.error}
        />
      )}
    </section>
  );
}
