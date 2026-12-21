import { Plus, Search } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";

export type PositionFilter = "all" | "assigned" | "empty";
export type PositionOrder = "name" | "code" | "size";

export function JobPositionFilters({ search, filter, order, busy, onSearch, onFilter, onOrder, onAdd }: {
  search: string; filter: PositionFilter; order: PositionOrder; busy: boolean;
  onSearch: (value: string) => void;
  onFilter: (value: PositionFilter) => void;
  onOrder: (value: PositionOrder) => void;
  onAdd: () => void;
}) {
  const filters = [
    { value: "all" as const, label: "Sva" },
    { value: "assigned" as const, label: "Sa radnicima" },
    { value: "empty" as const, label: "Bez radnika" },
  ];
  return (
    <div className="positions-toolbar">
      <div className="positions-search">
        <Search size={16} aria-hidden="true" />
        <input aria-label="Pretraga radnih mjesta" placeholder="Pronađi radno mjesto…" value={search}
          onChange={(e) => onSearch(e.target.value)} />
      </div>
      <div className="positions-filter" aria-label="Filter radnih mjesta">
        {filters.map((item) => (
          <button type="button" key={item.value} aria-pressed={filter === item.value}
            onClick={() => onFilter(item.value)}>{item.label}</button>
        ))}
      </div>
      <CustomSelect label="Sortiranje" value={order} onChange={(value) => onOrder(value as PositionOrder)}
        options={[
          { value: "name", label: "Naziv A–Ž" },
          { value: "code", label: "Šifra A–Ž" },
          { value: "size", label: "Najviše radnika" },
        ]} />
      <button type="button" className="primary" disabled={busy} onClick={onAdd}>
        <Plus size={16} /> Novo radno mjesto
      </button>
    </div>
  );
}
