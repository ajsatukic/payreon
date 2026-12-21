import { useState } from "react";
import { Plus, Building2 } from "lucide-react";
import type { Catalog } from "../../../types/models";
import { useDepartments } from "../hooks/useDepartments";
import { useMutation } from "../../../hooks/useMutation";
import { catalogsService } from "../../catalogs/services/catalogs.service";
import { Feedback } from "../../../components/ui/Feedback";
import { departmentStats } from "../utils/statistics";
import { DepartmentSummary } from "../components/DepartmentSummary";
import { DepartmentDirectory } from "../components/DepartmentDirectory";
import { DepartmentOverview } from "../components/DepartmentOverview";
import { DepartmentForm } from "../components/DepartmentForm";
import "../../../styles/departments.css";

export function DepartmentsPage() {
  const query = useDepartments();
  const mutation = useMutation();
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState<"name" | "size">("size");
  const [selected, setSelected] = useState<number>();
  const [editing, setEditing] = useState<Catalog | null | undefined>(undefined);

  const stats = (query.data?.departments ?? []).map((d) =>
    departmentStats(d, query.data?.workers ?? [])
  );
  const visible = stats.filter(({ department }) =>
    (department.naziv + " " + department.sifra).toLowerCase().includes(search.trim().toLowerCase())
  ).sort((a, b) => order === "size"
    ? b.members.length - a.members.length || a.department.naziv.localeCompare(b.department.naziv)
    : a.department.naziv.localeCompare(b.department.naziv));
  const current = visible.find((d) => d.department.id === selected) ?? visible[0];
  const maxMembers = Math.max(0, ...stats.map((d) => d.members.length));

  function edit(item: Catalog | null) {
    mutation.clear();
    setEditing(item);
  }

  return (
    <div className="org-page">
      <Feedback loading={query.loading} error={query.error || mutation.error} notice={mutation.notice} />
      {query.data && (
        <>
          <div className="org-page-title">
            <p>Organizaciona struktura i raspored radne snage.</p>
            <button className="primary" disabled={mutation.busy} onClick={() => edit(null)}><Plus size={16} /> Novo odjeljenje</button>
          </div>
          <DepartmentSummary departments={stats} />
          <div className="org-workspace">
            <DepartmentDirectory departments={visible} selectedId={current?.department.id}
              maxMembers={maxMembers} search={search} onSearch={setSearch}
              order={order} onOrder={setOrder} onSelect={setSelected} />
            {current ? (
              <DepartmentOverview key={current.department.id} stats={current} busy={mutation.busy}
                onEdit={() => edit(current.department)}
                onDelete={() => {
                  if (!current.members.length && confirm("Trajno obrisati odjeljenje " + current.department.naziv + "?")) {
                    void mutation.run(() => catalogsService.remove("odjeljenja", current.department.id), () => setSelected(undefined));
                  }
                }} />
            ) : (
              <div className="org-empty-detail"><Building2 size={30} /><p>{search ? "Nema rezultata za unesenu pretragu." : "Dodajte prvo odjeljenje."}</p></div>
            )}
          </div>
        </>
      )}
      {editing !== undefined && (
        <DepartmentForm item={editing} busy={mutation.busy} error={mutation.error}
          onClose={() => setEditing(undefined)}
          onSave={(value) => void mutation.run(
            () => catalogsService.save("odjeljenja", value, editing?.id),
            () => { setEditing(undefined); setSearch(""); }
          )} />
      )}
    </div>
  );
}
