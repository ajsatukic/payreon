import type { Catalog, Worker } from "../../../types/models";

export function positionStats(position: Catalog, workers: Worker[]) {
  const members = workers.filter((worker) => worker.radno_mjesto_id === position.id);
  const active = members.filter((worker) => Boolean(worker.aktivan));
  const departments: { id: number; name: string; count: number }[] = [];

  for (const worker of members) {
    const department = departments.find((d) => d.id === worker.odjeljenje_id);
    if (department) department.count++;
    else departments.push({ id: worker.odjeljenje_id, name: worker.odjeljenje, count: 1 });
  }

  departments.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const averageSalary = active.length
    ? active.reduce((sum, worker) => sum + Number(worker.plata), 0) / active.length
    : null;

  return { position, members, activeCount: active.length, averageSalary, departments };
}

export type PositionStats = ReturnType<typeof positionStats>;

export function positionMoney(amount: number | null) {
  return amount === null ? "—" : amount.toLocaleString("de-DE", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }) + " KM";
}
