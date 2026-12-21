import { useState } from "react";
import { Plus, Search } from "lucide-react";
import type { Catalog } from "../../../types/models";
import { useLanguages } from "../hooks/useLanguages";
import { useMutation } from "../../../hooks/useMutation";
import { catalogsService } from "../../catalogs/services/catalogs.service";
import { Feedback } from "../../../components/ui/Feedback";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import { languageStats } from "../utils/statistics";
import { LanguageSummary } from "../components/LanguageSummary";
import { LanguageDirectory } from "../components/LanguageDirectory";
import { LanguageDetails } from "../components/LanguageDetails";
import { LanguageForm } from "../components/LanguageForm";
import "../../../styles/languages.css";

export function LanguagesPage() {
  const query = useLanguages();
  const mutation = useMutation();
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("name");
  const [selected, setSelected] = useState<number>();
  const [editing, setEditing] = useState<Catalog | null | undefined>(undefined);

  const stats = (query.data?.languages ?? []).map((language) =>
    languageStats(language, query.data?.certificates ?? [])
  );
  const visible = stats.filter(({ language }) =>
    (language.naziv + " " + language.sifra).toLowerCase().includes(search.trim().toLowerCase())
  ).sort((a, b) => {
    if (order === "size") return b.members.length - a.members.length || a.language.naziv.localeCompare(b.language.naziv);
    if (order === "code") return a.language.sifra.localeCompare(b.language.sifra);
    return a.language.naziv.localeCompare(b.language.naziv);
  });
  const current = visible.find((s) => s.language.id === selected) ?? visible[0];

  function edit(item: Catalog | null) {
    mutation.clear();
    setEditing(item);
  }

  return (
    <div className="languages-page">
      <Feedback loading={query.loading} error={query.error || mutation.error} notice={mutation.notice} />
      {query.data && (
        <>
          <LanguageSummary languages={query.data.languages} certificates={query.data.certificates} />
          <section className="language-workspace">
            <div className="language-toolbar">
              <div className="language-search">
                <Search size={16} aria-hidden="true" />
                <input aria-label="Pretraga jezika" placeholder="Pronađi jezik…" value={search}
                  onChange={(e) => setSearch(e.target.value)} />
              </div>
              <CustomSelect label="Sortiranje jezika" value={order} onChange={setOrder} options={[
                { value: "name", label: "Naziv A–Ž" },
                { value: "code", label: "Šifra A–Ž" },
                { value: "size", label: "Najviše radnika" },
              ]} />
              <button className="primary" type="button" disabled={mutation.busy} onClick={() => edit(null)}>
                <Plus size={16} /> Novi jezik
              </button>
            </div>
            <LanguageDirectory languages={visible} selected={current?.language.id} onSelect={setSelected} />
            {current && <LanguageDetails key={current.language.id} stats={current} busy={mutation.busy}
              onEdit={() => edit(current.language)}
              onDelete={() => {
                if (!current.members.length && confirm("Trajno obrisati jezik " + current.language.naziv + "?")) {
                  void mutation.run(() => catalogsService.remove("jezici", current.language.id),
                    () => setSelected(undefined));
                }
              }} />}
          </section>
        </>
      )}
      {editing !== undefined && <LanguageForm item={editing} busy={mutation.busy} error={mutation.error}
        onClose={() => setEditing(undefined)}
        onSave={(value) => void mutation.run(
          () => catalogsService.save("jezici", value, editing?.id),
          () => { setEditing(undefined); setSearch(""); }
        )} />}
    </div>
  );
}
