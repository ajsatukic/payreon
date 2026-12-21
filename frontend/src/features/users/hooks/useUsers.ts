import { useResource } from "../../../hooks/useResource";
import { useMutation } from "../../../hooks/useMutation";
import { usersService } from "../services/users.service";
import { workersService } from "../../workers/services/workers.service";

async function loadUsers() {
  const [users, workers] = await Promise.all([
    usersService.list(),
    workersService.list(),
  ]);
  return { users, workers };
}

export function useUsers() {
  return { query: useResource(loadUsers), mutation: useMutation() };
}
