import { Search } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import { accountStats, type RoleFilter, type StatusFilter } from "../utils/accounts";

type Props = {
  counts: ReturnType<typeof accountStats>;
  role: RoleFilter;
  status: StatusFilter;
  search: string;
  onRole: (value: RoleFilter) => void;
  onStatus: (value: StatusFilter) => void;
  onSearch: (value: string) => void;
};

export function AccountFilters({ counts, role, status, search, onRole, onStatus, onSearch }: Props) {
  const roles: { value: RoleFilter; label: string; count: number }[] = [
    { value: "", label: "Svi računi", count: counts.total },
    { value: "ADMIN", label: "Administratori", count: counts.admins },
    { value: "RADNIK", label: "Radnici", count: counts.workers },
  ];
  return (
    <div className="accounts-filters">
      <div className="accounts-tabs" aria-label="Uloga korisnika">
        {roles.map((item) => (
          <button key={item.value} type="button" aria-pressed={role === item.value}
            className={role === item.value ? "selected" : ""}
            onClick={() => onRole(item.value)}>
            {item.label}<span>{item.count}</span>
          </button>
        ))}
      </div>
      <div className="accounts-search-tools">
        <label className="accounts-search">
          <Search size={17}/><input aria-label="Pretraži korisničke račune"
            value={search} onChange={(event) => onSearch(event.target.value)}
            placeholder="Pretraži korisnike..." />
        </label>
        <CustomSelect label="Status računa" value={status}
          options={[{ value: "", label: "Svi statusi" }, { value: "active", label: "Aktivni" }, { value: "inactive", label: "Neaktivni" }]}
          onChange={(value) => onStatus(value as StatusFilter)} />
      </div>
    </div>
  );
}
