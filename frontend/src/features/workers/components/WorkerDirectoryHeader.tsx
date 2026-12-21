import { UsersRound, UserRoundCheck, UserRoundX, UserRoundPlus } from "lucide-react";
import { workerStats } from "../utils/directory";

export function WorkerDirectoryHeader({ counts, status, onStatus, onAdd, busy }: {
  counts: ReturnType<typeof workerStats>;
  status: string;
  onStatus: (value: string) => void;
  onAdd: () => void;
  busy: boolean;
}) {
  const items = [
    { value: "", label: "Svi radnici", count: counts.total, Icon: UsersRound },
    { value: "1", label: "Aktivni", count: counts.active, Icon: UserRoundCheck },
    { value: "0", label: "Neaktivni", count: counts.inactive, Icon: UserRoundX },
  ];
  return (
    <div className="directory-heading">
      <div className="directory-tabs" aria-label="Status radnika">
        {items.map(({ value, label, count, Icon }) => (
          <button type="button" key={value} aria-pressed={status === value} onClick={() => onStatus(value)}>
            <Icon size={19}/><span><strong>{count}</strong><span>{label}</span></span>
          </button>
        ))}
      </div>
      <button type="button" className="primary directory-add" disabled={busy} onClick={onAdd}><UserRoundPlus size={17}/> Dodaj radnika</button>
    </div>
  );
}
