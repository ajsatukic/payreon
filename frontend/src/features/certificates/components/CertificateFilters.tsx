import { Plus, Search } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";

export type SkillFilter = "all" | "govori" | "pise" | "cita";

export function CertificateFilters({ search, language, languages, skill, admin, busy, onSearch, onLanguage, onSkill, onAdd }: {
  search: string; language: string; languages: { value: string | number; label: string }[];
  skill: SkillFilter; admin: boolean; busy: boolean;
  onSearch: (value: string) => void; onLanguage: (value: string) => void;
  onSkill: (value: SkillFilter) => void; onAdd: () => void;
}) {
  const filters: { value: SkillFilter; label: string }[] = [
    { value: "all", label: "Svi" }, { value: "govori", label: "Govori" },
    { value: "pise", label: "Piše" }, { value: "cita", label: "Čita" },
  ];
  return (
    <div className="certificates-toolbar">
      <div className="certificate-search">
        <Search size={16} aria-hidden="true" />
        <input aria-label="Pretraga certifikata" placeholder="Pretraži radnika ili jezik…" value={search}
          onChange={(e) => onSearch(e.target.value)} />
      </div>
      <CustomSelect label="Jezik" value={language} onChange={onLanguage}
        options={[{ value: "", label: "Svi jezici" }, ...languages]} />
      <div className="certificate-filters" aria-label="Filter kompetencija">
        {filters.map((filter) => (
          <button type="button" key={filter.value} aria-pressed={skill === filter.value}
            onClick={() => onSkill(filter.value)}>{filter.label}</button>
        ))}
      </div>
      {admin && <button type="button" className="primary" disabled={busy} onClick={onAdd}>
        <Plus size={16} /> Dodaj certifikat
      </button>}
    </div>
  );
}
