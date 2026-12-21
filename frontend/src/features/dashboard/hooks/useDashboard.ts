import { useResource } from "../../../hooks/useResource";
import { loadDashboard } from "../services/dashboard.service";
export function useDashboard() {
  return useResource(loadDashboard);
}
