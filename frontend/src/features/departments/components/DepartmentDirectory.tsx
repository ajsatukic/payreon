import { ChevronRight, Search } from "lucide-react";
import type { DepartmentStats } from "../utils/statistics";

export function DepartmentDirectory({ departments, selectedId, maxMembers, search, onSearch, order, onOrder, onSelect }: {
  departments: DepartmentStats[];
  selectedId: number | undefined;
  maxMembers: number;
  search: string;
  onSearch: (value: string) => void;
  order: "name" | "size";
  onOrder: (value: "name" | "size") => void;
  onSelect: (id: number) => void;
}) {
  return (
    <section className="org-directory">
      <div className="org-directory-top">
        <div className="org-heading"><h2>Organizacione jedinice</h2><span>{departments.length}</span></div>
        <div className="org-search">
          <Search size={15} aria-hidden="true" />
          <input aria-label="Pretraga odjeljenja" placeholder="Pronađi odjeljenje…" value={search}
            onChange={(e) => onSearch(e.target.value)} />
        </div>
        <div className="org-sort" aria-label="Sortiranje odjeljenja">
          <button type="button" aria-pressed={order === "size"} onClick={() => onOrder("size")}>Broj radnika</button>
          <button type="button" aria-pressed={order === "name"} onClick={() => onOrder("name")}>Naziv A–Ž</button>
        </div>
      </div>
      <div className="org-directory-list">
        {departments.map(({ department, members }) => (
          <button type="button" className="org-directory-row" key={department.id}
            aria-pressed={selectedId === department.id}
            onClick={() => onSelect(department.id)}>
            <div className="org-directory-name">
              <strong>{department.naziv}</strong>
              <span>{department.sifra}</span>
              <div className="org-mini-track" aria-hidden="true">
                <div style={{ width: (maxMembers ? members.length / maxMembers * 100 : 0) + "%" }} />
              </div>
            </div>
            <span className="org-directory-count" aria-label={members.length + " radnika"}>{members.length}</span>
            <ChevronRight size={15} />
          </button>
        ))}
        {!departments.length && <div className="empty">Nema odjeljenja za prikaz.</div>}
      </div>
    </section>
  );
}
