import { useState } from "react";
import type { Catalog } from "../../../types/models";
import { useJobPositions } from "../hooks/useJobPositions";
import { useMutation } from "../../../hooks/useMutation";
import { catalogsService } from "../../catalogs/services/catalogs.service";
import { Feedback } from "../../../components/ui/Feedback";
import { positionStats } from "../utils/statistics";
import { JobPositionSummary } from "../components/JobPositionSummary";
import { JobPositionFilters, type PositionFilter, type PositionOrder } from "../components/JobPositionFilters";
import { JobPositionList } from "../components/JobPositionList";
import { JobPositionForm } from "../components/JobPositionForm";
import "../../../styles/job-positions.css";

export function JobPositionsPage() {
  const query = useJobPositions();
  const mutation = useMutation();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<PositionFilter>("all");
  const [order, setOrder] = useState<PositionOrder>("name");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [editing, setEditing] = useState<Catalog | null | undefined>(undefined);

  const stats = (query.data?.positions ?? []).map((position) =>
    positionStats(position, query.data?.workers ?? [])
  );
  const visible = stats.filter(({ position, members }) =>
    (position.naziv + " " + position.sifra).toLowerCase().includes(search.trim().toLowerCase()) &&
    (filter === "all" || (filter === "assigned" ? members.length > 0 : members.length === 0))
  ).sort((a, b) => {
    if (order === "size") return b.members.length - a.members.length || a.position.naziv.localeCompare(b.position.naziv);
    if (order === "code") return a.position.sifra.localeCompare(b.position.sifra);
    return a.position.naziv.localeCompare(b.position.naziv);
  });
  const maxMembers = Math.max(0, ...stats.map((s) => s.members.length));

  function edit(item: Catalog | null) {
    mutation.clear();
    setEditing(item);
  }

  return (
    <div className="positions-page">
      <Feedback loading={query.loading} error={query.error || mutation.error} notice={mutation.notice} />
      {query.data && (
        <>
          <JobPositionSummary positions={stats} />
          <section className="positions-workspace">
            <JobPositionFilters search={search} filter={filter} order={order} busy={mutation.busy}
              onSearch={setSearch} onFilter={setFilter} onOrder={setOrder} onAdd={() => edit(null)} />
            <JobPositionList positions={visible} expanded={expanded} maxMembers={maxMembers} busy={mutation.busy}
              onToggle={(id) => setExpanded(expanded === id ? null : id)}
              onEdit={edit}
              onDelete={(position) => {
                const statsForPosition = stats.find((s) => s.position.id === position.id);
                if (statsForPosition && !statsForPosition.members.length && confirm("Trajno obrisati radno mjesto " + position.naziv + "?")) {
                  void mutation.run(() => catalogsService.remove("radna-mjesta", position.id), () => setExpanded(null));
                }
              }} />
          </section>
        </>
      )}
      {editing !== undefined && (
        <JobPositionForm item={editing} busy={mutation.busy} error={mutation.error} onClose={() => setEditing(undefined)}
          onSave={(value) => void mutation.run(
            () => catalogsService.save("radna-mjesta", value, editing?.id),
            () => { setEditing(undefined); setSearch(""); setFilter("all"); }
          )} />
      )}
    </div>
  );
}
