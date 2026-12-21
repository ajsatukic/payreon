import { severityClass, severityLabel } from "../utils/anomaly";

export function AnomalyBadge({ severity }: { severity: string }) {
  return <span className={"anomaly-severity " + severityClass(severity)}><i />{severityLabel(severity)}</span>;
}
