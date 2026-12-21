import ExcelJS from "exceljs";
import type { Worksheet } from "exceljs";
import type { Report } from "../../../types/models";
import type { Range } from "../types/report.types";
import { fullName } from "../../../utils/format";
import { paymentBreakdown, reportDate } from "./report";

type ReportScope = { department: string; worker: string };

const navy = "FF172C43";
const blue = "FF344F6A";
const mint = "FF78BDB5";
const mist = "FFD5EAE6";
const cloud = "FFF4F7F9";
const white = "FFFFFFFF";
const currency = '#,##0.00 "KM"';

function banner(sheet: Worksheet, lastColumn: string, title: string, range: Range, scope: ReportScope) {
  sheet.mergeCells("A1:" + lastColumn + "1");
  const heading = sheet.getCell("A1");
  heading.value = "PAYREON  |  " + title;
  heading.font = { name: "Calibri", size: 19, bold: true, color: { argb: white } };
  heading.fill = { type: "pattern", pattern: "solid", fgColor: { argb: navy } };
  heading.alignment = { vertical: "middle", indent: 1 };
  sheet.getRow(1).height = 36;
  sheet.mergeCells("A2:" + lastColumn + "2");
  sheet.getCell("A2").value = "Period: " + reportDate(range.od) + " – " + reportDate(range.do);
  sheet.mergeCells("A3:" + lastColumn + "3");
  sheet.getCell("A3").value = scope.department + "  ·  " + scope.worker;
  for (const index of [2, 3]) {
    const cell = sheet.getCell("A" + index);
    cell.font = { name: "Calibri", size: 11, color: { argb: blue } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: mist } };
    cell.alignment = { vertical: "middle", indent: 1, wrapText: true };
    sheet.getRow(index).height = 24;
  }
}

function tableHeader(sheet: Worksheet, row: number, labels: string[]) {
  sheet.getRow(row).values = labels;
  sheet.getRow(row).height = 25;
  for (let index = 1; index <= labels.length; index++) {
    const cell = sheet.getRow(row).getCell(index);
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: blue } };
    cell.font = { name: "Calibri", bold: true, color: { argb: white } };
    cell.alignment = { vertical: "middle", indent: 1, wrapText: true };
  }
}

function formatRow(sheet: Worksheet, row: number, columns: number, alternate: boolean) {
  sheet.getRow(row).height = 22;
  for (let column = 1; column <= columns; column++) {
    const cell = sheet.getRow(row).getCell(column);
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: alternate ? cloud : white } };
    cell.font = { name: "Calibri", size: 11, color: { argb: navy } };
    cell.alignment = { vertical: "middle", indent: 1 };
    cell.border = { bottom: { style: "hair", color: { argb: "FFE3EBEF" } } };
  }
}

export function createReportWorkbook(report: Report, range: Range, scope: ReportScope) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Payreon";
  workbook.created = new Date();

  const summary = workbook.addWorksheet("Sažetak", { views: [{ showGridLines: false }] });
  summary.columns = [{ width: 34 }, { width: 23 }, { width: 23 }];
  banner(summary, "C", "Finansijski izvještaj", range, scope);
  tableHeader(summary, 5, ["Pokazatelj", "Vrijednost", ""]);
  const stats = report.statistika;
  const indicators = [
    { name: "Ukupno isplaćeno", value: Number(stats.ukupno), money: true },
    { name: "Broj isplata", value: Number(stats.broj_isplata), money: false },
    { name: "Prosječna isplata", value: Number(stats.prosjek), money: true },
    { name: "Najveća isplata", value: Number(stats.maksimum), money: true },
  ];
  indicators.forEach((item, index) => {
    const row = index + 6;
    summary.getRow(row).values = [item.name, item.value];
    formatRow(summary, row, 3, index % 2 === 0);
    if (item.money) summary.getCell("B" + row).numFmt = currency;
    summary.getCell("B" + row).font = { name: "Calibri", bold: true, size: 12, color: { argb: navy } };
  });
  tableHeader(summary, 11, ["Način isplate", "Broj isplata", "Ukupni iznos"]);
  paymentBreakdown(report.isplate).forEach((item, index) => {
    const row = 12 + index;
    summary.getRow(row).values = [item.name, item.count, item.amount];
    formatRow(summary, row, 3, index % 2 === 0);
    summary.getCell("C" + row).numFmt = currency;
  });
  summary.getCell("A15").value = "Zbir evidentiranih isplata u odabranom periodu.";
  summary.mergeCells("A15:C15");
  summary.getCell("A15").font = { name: "Calibri", italic: true, color: { argb: blue } };
  summary.getCell("A15").alignment = { wrapText: true, vertical: "middle" };
  summary.getRow(15).height = 26;

  const rows = workbook.addWorksheet("Isplate", { views: [{ state: "frozen", ySplit: 5, showGridLines: false }] });
  const maxName = report.isplate.reduce((max, p) => Math.max(max, fullName(p).length), 22);
  rows.columns = [{ width: Math.min(maxName + 5, 48) }, { width: 12 }, { width: 17 }, { width: 19 }, { width: 21 }];
  banner(rows, "E", "Evidencija isplata", range, scope);
  tableHeader(rows, 5, ["Radnik", "Broj", "Datum", "Način isplate", "Iznos (KM)"]);
  report.isplate.forEach((p, index) => {
    const row = 6 + index;
    const date = new Date(p.datum_isplate.slice(0, 10) + "T00:00:00Z");
    rows.getRow(row).values = [fullName(p), Number(p.redni_broj),
      Number.isNaN(date.getTime()) ? reportDate(p.datum_isplate) : date,
      p.nacin_isplate === "AUTOMATSKA" ? "Automatska" : "Ručna", Number(p.iznos)];
    formatRow(rows, row, 5, index % 2 === 0);
    rows.getCell("C" + row).numFmt = "dd.mm.yyyy";
    rows.getCell("E" + row).numFmt = currency;
  });
  rows.autoFilter = { from: "A5", to: "E" + Math.max(5, 5 + report.isplate.length) };
  const totalRow = 6 + report.isplate.length;
  rows.mergeCells("A" + totalRow + ":D" + totalRow);
  rows.getCell("A" + totalRow).value = "UKUPNO";
  rows.getCell("E" + totalRow).value = Number(stats.ukupno);
  rows.getCell("E" + totalRow).numFmt = currency;
  for (let column = 1; column <= 5; column++) {
    const cell = rows.getRow(totalRow).getCell(column);
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: mint } };
    cell.font = { name: "Calibri", bold: true, color: { argb: navy } };
    cell.alignment = { vertical: "middle", indent: 1 };
  }
  rows.getRow(totalRow).height = 28;
  return workbook;
}

export async function downloadExcel(report: Report, range: Range, scope: ReportScope) {
  const workbook = createReportWorkbook(report, range, scope);
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([new Uint8Array(buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Payreon-izvjestaj-" + range.od + "_" + range.do + ".xlsx";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
