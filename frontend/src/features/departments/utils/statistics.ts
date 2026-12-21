import type { Catalog, Worker } from "../../../types/models";

export function departmentStats(department: Catalog, workers: Worker[]) {
  const members = workers.filter((worker) => worker.odjeljenje_id === department.id);
  const active = members.filter((worker) => Boolean(worker.aktivan));
  return {
    department,
    members,
    activeCount: active.length,
    inactiveCount: members.length - active.length,
    baseSalary: active.reduce((total, worker) => total + Number(worker.plata), 0),
  };
}

export type DepartmentStats = ReturnType<typeof departmentStats>;

export function departmentMoney(value: number) {
  return value.toLocaleString("de-DE", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }) + " KM";
}
