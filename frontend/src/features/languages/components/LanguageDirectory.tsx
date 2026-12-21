import { ChevronRight } from "lucide-react";
import type { LanguageStats } from "../utils/statistics";
import { LanguageFlag } from "./LanguageFlag";

export function LanguageDirectory({ languages, selected, onSelect }: {
  languages: LanguageStats[]; selected: number | undefined; onSelect: (id: number) => void;
}) {
  return (
    <section className="language-directory" aria-label="Katalog jezika">
      {languages.map(({ language, members }) => (
        <button type="button" className="language-tile" key={language.id}
          aria-pressed={selected === language.id} onClick={() => onSelect(language.id)}>
          <LanguageFlag name={language.naziv} />
          <span className="language-tile-name"><strong>{language.naziv}</strong><small>{language.sifra}</small></span>
          <span className="language-tile-count"><strong>{members.length}</strong><small>radnika</small></span>
          <ChevronRight size={15} className="language-chevron" />
        </button>
      ))}
      {!languages.length && <div className="empty">Nema jezika za prikaz.</div>}
    </section>
  );
}
