import { ArrowUpRight, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import type { LanguageStats } from "../utils/statistics";
import { LanguageFlag } from "./LanguageFlag";
import { LanguageSkills } from "./LanguageSkills";

export function LanguageDetails({ stats, busy, onEdit, onDelete }: {
  stats: LanguageStats; busy: boolean; onEdit: () => void; onDelete: () => void;
}) {
  return (
    <section className="language-detail">
      <div className="language-detail-heading">
        <div className="language-detail-title">
          <LanguageFlag name={stats.language.naziv} />
          <div><small>Šifra: {stats.language.sifra}</small><h2>{stats.language.naziv}</h2></div>
        </div>
        <div className="language-detail-actions">
          <Link className="language-certificate-link" to={"/certifikati?jezik=" + stats.language.id}>Certifikati <ArrowUpRight size={14} /></Link>
          <button type="button" onClick={onEdit} disabled={busy}><Pencil size={14} /> Uredi</button>
          <button type="button" onClick={onDelete} disabled={busy || stats.members.length > 0}
            aria-label="Obriši jezik"
            title={stats.members.length ? "Jezik ima povezane certifikate." : "Obriši jezik"}>
            <Trash2 size={15} />
          </button>
        </div>
      </div>
      <LanguageSkills stats={stats} />
    </section>
  );
}
