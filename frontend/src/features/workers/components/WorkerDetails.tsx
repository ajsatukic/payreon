import { UserRound, CalendarDays, Fingerprint, BriefcaseBusiness, UsersRound } from "lucide-react";
import type { Worker } from "../../../types/models";
import { profileDate } from "../utils/profile";

export function WorkerDetails({ worker }: { worker: Worker }) {
  const details = [
    { label: "JMBG", value: worker.jmbg, icon: Fingerprint },
    { label: "Pol", value: worker.pol === "M" ? "Muški" : "Ženski", icon: UserRound },
    { label: "Datum zaposlenja", value: profileDate(worker.datum_zaposlenja), icon: CalendarDays },
    { label: "Tip zaposlenja", value: worker.tip_zaposlenja === "REDOVAN" ? "Redovan" : "Konsultant", icon: BriefcaseBusiness },
    { label: "Rukovodilac", value: worker.rukovodilac || "Nije dodijeljen", icon: UsersRound },
  ];

  return (
    <section className="worker-personal">
      <h2>Lični i radni podaci</h2>
      <dl className="worker-data-list">
        {details.map(({ label, value, icon: Icon }) => (
          <div className="worker-data-row" key={label}>
            <span className="worker-data-icon" aria-hidden="true"><Icon size={17} /></span>
            <div><dt>{label}</dt><dd>{value}</dd></div>
          </div>
        ))}
      </dl>
    </section>
  );
}
