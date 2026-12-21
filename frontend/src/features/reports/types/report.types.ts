export interface Range {
  od: string;
  do: string;
  radnik_id: string;
  odjeljenje_id: string;
}

export type PeriodPreset = "month" | "previous" | "year" | "custom";
