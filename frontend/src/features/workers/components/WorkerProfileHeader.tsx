import { BriefcaseBusiness, Building2 } from "lucide-react";
import type { Worker, Money } from "../../../types/models";
import { fullName } from "../../../utils/format";
import { profileMoney } from "../utils/profile";

export function WorkerProfileHeader({ worker, total }: { worker: Worker; total: Money }) {
  const initials = (worker.ime.charAt(0) + worker.prezime.charAt(0)).toUpperCase();
  return (
    <div className="worker-cover">
      <div className="worker-identity">
        <div className="worker-avatar" aria-hidden="true">{initials}</div>
        <div className="worker-identity-text">
          <div className="worker-code">
            Šifra: {worker.sifra}
            <span className={worker.aktivan ? "worker-status active" : "worker-status"}>
              <span />{worker.aktivan ? "Aktivan" : "Neaktivan"}
            </span>
          </div>
          <h2>{fullName(worker)}</h2>
          <div className="worker-meta">
            <span><BriefcaseBusiness size={14} /> {worker.radno_mjesto}</span>
            <span><Building2 size={14} /> {worker.odjeljenje}</span>
          </div>
        </div>
      </div>
      <div className="worker-cover-total">
        <span>Ukupno isplaćeno</span>
        <strong>{profileMoney(total)}</strong>
        <small>Sve evidentirane isplate</small>
      </div>
    </div>
  );
}
