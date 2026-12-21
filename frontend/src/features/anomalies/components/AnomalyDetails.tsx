import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, CheckCircle2, Clock3, UserRound, Wallet, Info } from "lucide-react";
import type { Anomaly } from "../../../types/models";
import { fullName } from "../../../utils/format";
import { anomalyDate, anomalyType } from "../utils/anomaly";
import { AnomalyBadge } from "./AnomalyBadge";

export function AnomalyDetails({ anomaly, busy, onResolve }: {
  anomaly: Anomaly; busy: boolean; onResolve: () => Promise<boolean>;
}) {
  const [confirming, setConfirming] = useState(false);

  async function resolve() {
    if (await onResolve()) setConfirming(false);
  }

  return (
    <section className="anomaly-detail">
      <div className="anomaly-detail-top">
        <span>Nepravilnost #{anomaly.id}</span>
        <span className={anomaly.rijesena ? "anomaly-status resolved" : "anomaly-status"}>
          {anomaly.rijesena ? <CheckCircle2 size={13}/> : <Clock3 size={13}/>}
          {anomaly.rijesena ? "Riješena" : "Otvorena"}
        </span>
      </div>
      <div className="anomaly-detail-title"><h2>{anomalyType(anomaly.tip)}</h2><AnomalyBadge severity={anomaly.ozbiljnost}/></div>
      <div className="anomaly-description">
        <h3>Opis detektovane nepravilnosti</h3><p>{anomaly.opis}</p>
      </div>
      <dl className="anomaly-detail-data">
        <div>
          <dt><UserRound size={16}/> Radnik</dt>
          <dd><Link to={"/radnici/" + anomaly.radnik_id}>{fullName(anomaly)}<ArrowUpRight size={13}/></Link></dd>
        </div>
        <div><dt><Clock3 size={16}/> Datum detekcije</dt><dd>{anomalyDate(anomaly.datum_detekcije)}</dd></div>
        <div><dt><Wallet size={16}/> Povezana isplata</dt><dd>{anomaly.isplata_id === null ? "Nije povezana" : "#" + anomaly.isplata_id}</dd></div>
      </dl>
      {!anomaly.rijesena ? (
        <div className="anomaly-resolve">
          <div className="anomaly-resolve-note"><Info size={16}/><p>Označavanje anomalije kao riješene mijenja njen status, ali ne mijenja platu ili isplatu radnika. Prvo provjeri i ispravi uzrok ako je potrebno.</p></div>
          {confirming ? (
            <div className="anomaly-confirm">
              <p>Potvrđuješ da je nepravilnost pregledana i može biti označena kao riješena?</p>
              <div><button type="button" disabled={busy} onClick={() => setConfirming(false)}>Odustani</button>
                <button type="button" className="primary" disabled={busy} onClick={() => void resolve()}><Check size={15}/> Potvrdi</button></div>
            </div>
          ) : <button type="button" className="primary" disabled={busy} onClick={() => setConfirming(true)}><Check size={16}/> Označi kao riješenu</button>}
        </div>
      ) : <div className="anomaly-resolved-note"><CheckCircle2 size={18}/> Nepravilnost je evidentirana kao riješena.</div>}
    </section>
  );
}
