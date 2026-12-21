import { useCallback } from "react";
import { useResource } from "../../../hooks/useResource";
import { workersService } from "../../workers/services/workers.service";
import { catalogsService } from "../../catalogs/services/catalogs.service";
import { reportsService } from "../services/reports.service";
import type { Range } from "../types/report.types";

async function loadOptions() {
  const [workers, departments] = await Promise.all([
    workersService.list(), catalogsService.list("odjeljenja"),
  ]);
  return { workers, departments };
}

export function useReportOptions() {
  return useResource(loadOptions);
}

export function useReport(range: Range) {
  return useResource(useCallback(async () => ({
    range, report: await reportsService.get(range),
  }), [range]));
}
