import type { Role, User, Worker } from "../../../types/models";
import { fullName } from "../../../utils/format";

export type RoleFilter = "" | Role;
export type StatusFilter = "" | "active" | "inactive";
export type AccountRow = { user: User; worker?: Worker };

export function accountStatus(user: User) {
  if (user.aktivan === undefined) return "unknown";
  return user.aktivan ? "active" : "inactive";
}

export function accountRows(users: User[], workers: Worker[]): AccountRow[] {
  const byId = new Map(workers.map((worker) => [worker.id, worker]));
  return users.map((user) => ({
    user, worker: user.radnik_id === null ? undefined : byId.get(user.radnik_id),
  }));
}

export function accountStats(users: User[]) {
  return {
    total: users.length,
    admins: users.filter((user) => user.uloga === "ADMIN").length,
    workers: users.filter((user) => user.uloga === "RADNIK").length,
    active: users.filter((user) => accountStatus(user) === "active").length,
    inactive: users.filter((user) => accountStatus(user) === "inactive").length,
  };
}

export function filterAccounts(rows: AccountRow[], role: RoleFilter, status: StatusFilter, search: string) {
  const term = search.trim().toLowerCase();
  return rows.filter(({ user, worker }) => {
    const name = worker ? fullName(worker) : "";
    return (!role || user.uloga === role)
      && (!status || accountStatus(user) === status)
      && (!term || [user.korisnicko_ime, name, worker?.sifra ?? "", worker?.odjeljenje ?? ""]
        .some((value) => value.toLowerCase().includes(term)));
  });
}

export function availableWorkers(users: User[], workers: Worker[]) {
  return workers.filter((worker) => !users.some((user) => user.radnik_id === worker.id));
}

export function accountDate(value?: string) {
  if (!value) return "—";
  const [year, month, day] = value.slice(0, 10).split("-");
  return year && month && day ? day + "." + month + "." + year + "." : "—";
}
