import { api } from "../../../api/client";
import type { Report } from "../../../types/models";
export const reportsService = {
  get: (range: {
    od: string;
    do: string;
    radnik_id: string;
    odjeljenje_id: string;
  }) =>
    api<Report>(
      "/izvjestaji?" +
        new URLSearchParams(Object.entries(range).filter(([, v]) => v !== "")),
    ),
};
