import { useResource } from "../../../hooks/useResource";
import { useMutation } from "../../../hooks/useMutation";
import { anomaliesService } from "../services/anomalies.service";

export function useAnomalies() {
  const query = useResource(anomaliesService.list);
  const mutation = useMutation();
  return { query, mutation };
}
