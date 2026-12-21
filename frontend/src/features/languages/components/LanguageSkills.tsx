import { BookOpen, Mic, PenLine } from "lucide-react";
import type { LanguageStats } from "../utils/statistics";

export function LanguageSkills({ stats }: { stats: LanguageStats }) {
  const total = stats.members.length;
  const skills = [
    { label: "Govori", count: stats.speaking, icon: Mic, color: "#344F6A" },
    { label: "Piše", count: stats.writing, icon: PenLine, color: "#78BDB5" },
    { label: "Čita", count: stats.reading, icon: BookOpen, color: "#A0CEC8" },
  ];

  return (
    <section className="language-skills">
      <h3>Jezičke kompetencije</h3>
      <p>Udio među radnicima s evidentiranim jezikom.</p>
      <div className="language-skill-grid">
      {skills.map(({ label, count, icon: Icon, color }) => (
        <div className="language-skill" key={label}>
          <div className="language-skill-label">
            <span><Icon size={15} />{label}</span>
            <strong>{count} / {total}</strong>
          </div>
          <div className="language-skill-track" aria-hidden="true">
            <div style={{ width: (total ? count / total * 100 : 0) + "%", background: color }} />
          </div>
        </div>
      ))}
      </div>
      <div className="language-all-skills">
        <div><small>Sve tri kompetencije</small><strong>{stats.allSkills} radnika</strong></div>
        <span>{total ? Math.round(stats.allSkills / total * 100) : 0}%</span>
      </div>
    </section>
  );
}
