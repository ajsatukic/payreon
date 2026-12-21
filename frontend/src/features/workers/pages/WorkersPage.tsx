import { useState } from "react";
import type { Worker } from "../../../types/models";
import { useWorkers } from "../hooks/useWorkers";
import { useMutation } from "../../../hooks/useMutation";
import { workersService } from "../services/workers.service";
import { Feedback } from "../../../components/ui/Feedback";
import { WorkerDirectoryHeader } from "../components/WorkerDirectoryHeader";
import { WorkerFilters } from "../components/WorkerFilters";
import { WorkersTable } from "../components/WorkersTable";
import { WorkerPagination } from "../components/WorkerPagination";
import { WorkerForm } from "../components/WorkerForm";
import { filterWorkers, sortWorkers, workerStats, type WorkerFiltersValue, type WorkerSort } from "../utils/directory";
import "../../../styles/worker-directory.css";

const emptyFilters = { search: "", department: "", status: "", employment: "" };

export function WorkersPage() {
  const query = useWorkers();
  const mutation = useMutation();
  const [filters, setFilters] = useState<WorkerFiltersValue>(emptyFilters);
  const [sort, setSort] = useState<WorkerSort>("name");
  const [ascending, setAscending] = useState(true);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [editing, setEditing] = useState<Worker | null | undefined>(undefined);
  const data = query.data;
  const workers = data?.workers ?? [];
  const rows = sortWorkers(filterWorkers(workers, filters), sort, ascending);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pages - 1);

  function updateFilters(value: WorkerFiltersValue) {
    setFilters(value);
    setPage(0);
  }

  return (
    <div className="worker-directory">
      <Feedback error={query.error || (editing === undefined ? mutation.error : "")} notice={mutation.notice} loading={query.loading}/>
      {data && <>
        <WorkerDirectoryHeader counts={workerStats(workers)} status={filters.status}
          onStatus={(status) => updateFilters({ ...filters, status })} busy={mutation.busy || query.loading}
          onAdd={() => { mutation.clear(); setEditing(null); }}/>
        <section className="directory-panel">
          <WorkerFilters filters={filters} departments={data.departments} onChange={updateFilters} onReset={() => updateFilters(emptyFilters)}/>
          <WorkersTable workers={rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize)}
            sort={sort} ascending={ascending} busy={mutation.busy || query.loading}
            onSort={(value) => { setAscending(sort === value ? !ascending : true); setSort(value); setPage(0); }}
            onEdit={(worker) => { mutation.clear(); setEditing(worker); }}
            onDelete={(worker) => void mutation.run(() => workersService.remove(worker.id))}/>
          <WorkerPagination page={currentPage} pages={pages} pageSize={pageSize} total={rows.length}
            onPage={setPage} onPageSize={(size) => { setPageSize(size); setPage(0); }}/>
        </section>
        {editing !== undefined && <WorkerForm item={editing} workers={data.workers} departments={data.departments} jobs={data.jobs}
          error={mutation.error} busy={mutation.busy}
          onClose={() => { setEditing(undefined); mutation.clear(); }}
          onSave={(value) => void mutation.run(() => editing ? workersService.update(editing.id, value) : workersService.create(value), () => setEditing(undefined))}/>}
      </>}
    </div>
  );
}
