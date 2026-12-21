import type { Worker } from "../../../types/models";

export type WorkerFiltersValue = {
  search: string;
  department: string;
  status: string;
  employment: string;
};

export type WorkerSort = "name" | "code" | "department" | "job" | "salary" | "status";

export function workerStats(workers: Worker[]) {
  const active = workers.filter((worker) => Boolean(worker.aktivan)).length;
  return { total: workers.length, active, inactive: workers.length - active };
}

export function workerInitials(worker: Worker) {
  return (worker.ime.charAt(0) + worker.prezime.charAt(0)).toUpperCase();
}

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

export function filterWorkers(workers: Worker[], filters: WorkerFiltersValue) {
  const term = normalize(filters.search.trim());
  return workers.filter((worker) => {
    const text = normalize([
      worker.ime + " " + worker.prezime, worker.prezime + " " + worker.ime,
      worker.sifra, worker.jmbg, worker.odjeljenje, worker.radno_mjesto, worker.rukovodilac ?? "",
    ].join(" "));
    return (!term || text.includes(term))
      && (!filters.department || worker.odjeljenje_id === Number(filters.department))
      && (!filters.status || Number(worker.aktivan) === Number(filters.status))
      && (!filters.employment || worker.tip_zaposlenja === filters.employment);
  });
}

export function sortWorkers(workers: Worker[], key: WorkerSort, ascending: boolean) {
  const direction = ascending ? 1 : -1;
  return [...workers].sort((a, b) => {
    let order = 0;
    if (key === "name") order = (a.prezime + " " + a.ime).localeCompare(b.prezime + " " + b.ime, "bs");
    if (key === "code") order = a.sifra.localeCompare(b.sifra, "bs");
    if (key === "department") order = a.odjeljenje.localeCompare(b.odjeljenje, "bs");
    if (key === "job") order = a.radno_mjesto.localeCompare(b.radno_mjesto, "bs");
    if (key === "salary") order = Number(a.plata) - Number(b.plata);
    if (key === "status") order = Number(a.aktivan) - Number(b.aktivan);
    return direction * order;
  });
}
