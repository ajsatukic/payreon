import { Search, X } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import type { Catalog } from "../../../types/models";
import type { WorkerFiltersValue } from "../utils/directory";

export function WorkerFilters({ filters, departments, onChange, onReset }: {
  filters: WorkerFiltersValue;
  departments: Catalog[];
  onChange: (value: WorkerFiltersValue) => void;
  onReset: () => void;
}) {
  return (
    <div className="directory-filters">
      <label className="directory-search">
        <Search size={17}/><input value={filters.search} placeholder="Ime, prezime, šifra..." aria-label="Pretraži radnike"
          onChange={(event) => onChange({ ...filters, search: event.target.value })}/>
        {filters.search && <button type="button" aria-label="Obriši pretragu" onClick={() => onChange({ ...filters, search: "" })}><X size={15}/></button>}
      </label>
      <div className="directory-filter-options">
        <CustomSelect label="Odjeljenje" value={filters.department}
          options={[{ value: "", label: "Sva odjeljenja" }, ...departments.map((d) => ({ value: d.id, label: d.naziv }))]}
          onChange={(value) => onChange({ ...filters, department: value })}/>
        <CustomSelect label="Tip zaposlenja" value={filters.employment}
          options={[{ value: "", label: "Svi tipovi zaposlenja" }, { value: "REDOVAN", label: "Redovni" }, { value: "KONSULTANT", label: "Konsultanti" }]}
          onChange={(value) => onChange({ ...filters, employment: value })}/>
        {Object.values(filters).some(Boolean) && <button type="button" className="directory-reset" onClick={onReset}><X size={14}/> Poništi filtere</button>}
      </div>
    </div>
  );
}
