import { ChevronLeft, ChevronRight } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";

export function WorkerPagination({ page, pages, pageSize, total, onPage, onPageSize }: {
  page: number;
  pages: number;
  pageSize: number;
  total: number;
  onPage: (page: number) => void;
  onPageSize: (size: number) => void;
}) {
  return (
    <div className="directory-pagination">
      <span>Prikaz {total ? page * pageSize + 1 : 0}–{Math.min((page + 1) * pageSize, total)} od {total} radnika</span>
      <div className="directory-page-controls">
        <CustomSelect label="Radnika po stranici" value={pageSize}
          options={[10, 20, 50].map(size => ({ value: size, label: size + " / stranici" }))}
          onChange={(value) => onPageSize(Number(value))}/>
        <button type="button" aria-label="Prethodna stranica" disabled={page === 0} onClick={() => onPage(page - 1)}><ChevronLeft size={16}/></button>
        <span>{page + 1} / {pages}</span>
        <button type="button" aria-label="Sljedeća stranica" disabled={page + 1 >= pages} onClick={() => onPage(page + 1)}><ChevronRight size={16}/></button>
      </div>
    </div>
  );
}
