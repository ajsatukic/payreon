import { Globe2, UsersRound, BookOpenCheck } from "lucide-react";
import type { Catalog, Certificate } from "../../../types/models";

export function LanguageSummary({ languages, certificates }: { languages: Catalog[]; certificates: Certificate[] }) {
  const people = new Set(certificates.map((c) => c.radnik_id)).size;
  const items = [
    { label: "Jezici u katalogu", value: languages.length, icon: Globe2 },
    { label: "Radnici sa zapisom", value: people, icon: UsersRound },
    { label: "Zapisi kompetencija", value: certificates.length, icon: BookOpenCheck },
  ];
  return (
    <section className="language-summary" aria-label="Statistika jezika">
      {items.map(({ label, value, icon: Icon }) => (
        <div className="language-summary-item" key={label}>
          <span className="language-summary-icon"><Icon size={19} /></span>
          <div><small>{label}</small><strong>{value}</strong></div>
        </div>
      ))}
    </section>
  );
}
