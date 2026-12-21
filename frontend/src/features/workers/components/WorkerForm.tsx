import { useState } from "react";
import { Drawer } from "../../../components/ui/Drawer";
import { Field, Toggle } from "../../../components/forms/Field";
import { today, fullName } from "../../../utils/format";
import type { Worker, WorkerInput, Catalog } from "../../../types/models";
import { validateWorker } from "../validation/worker.validation";
export function WorkerForm({
  item,
  workers,
  departments,
  jobs,
  onClose,
  onSave,
  busy,
  error,
}: {
  item: Worker | null;
  workers: Worker[];
  departments: Catalog[];
  jobs: Catalog[];
  onClose: () => void;
  onSave: (data: WorkerInput & { aktivan: boolean }) => void;
  busy: boolean;
  error: string;
}) {
  const [v, setForm] = useState<WorkerInput & { aktivan: boolean }>(
    item
      ? {
          jmbg: item.jmbg,
          sifra: item.sifra,
          ime: item.ime,
          prezime: item.prezime,
          datum_zaposlenja: item.datum_zaposlenja,
          plata: item.plata,
          stimulacija: item.stimulacija,
          pol: item.pol,
          tip_zaposlenja: item.tip_zaposlenja,
          odjeljenje_id: item.odjeljenje_id,
          radno_mjesto_id: item.radno_mjesto_id,
          rukovodilac_id: item.rukovodilac_id,
          aktivan: !!item.aktivan,
        }
      : {
          jmbg: "",
          sifra: "",
          ime: "",
          prezime: "",
          datum_zaposlenja: today(),
          plata: 0,
          stimulacija: 0,
          pol: "M",
          tip_zaposlenja: "REDOVAN",
          odjeljenje_id: 0,
          radno_mjesto_id: 0,
          rukovodilac_id: null,
          aktivan: true,
        },
  );
  const [validation, setValidation] = useState("");
  function change<K extends keyof typeof v>(k: K, value: (typeof v)[K]) {
    setForm({ ...v, [k]: value });
  }
  return (
    <Drawer
      title={item ? "Uredi radnika" : "Novi radnik"}
      onClose={onClose}
      busy={busy}
      error={validation || error}
      onSave={() => {
        const msg = validateWorker(v);
        setValidation(msg);
        if (!msg) onSave(v);
      }}
    >
      {(["jmbg", "sifra", "ime", "prezime"] as const).map((k, i) => (
        <Field
          key={k}
          label={["JMBG", "Šifra", "Ime", "Prezime"][i]}
          value={v[k]}
          onChange={(x) => change(k, x)}
          pattern={k === "jmbg" ? "[0-9]{13}" : undefined}
        />
      ))}
      <Field
        label="Datum zaposlenja"
        type="date"
        value={v.datum_zaposlenja}
        onChange={(x) => change("datum_zaposlenja", x)}
      />
      <Field
        label="Plata"
        type="number"
        min={0}
        value={v.plata}
        onChange={(x) => change("plata", x)}
      />
      <Field
        label="Stimulacija"
        type="number"
        min={0}
        value={v.stimulacija}
        onChange={(x) => change("stimulacija", x)}
      />
      <Field
        label="Pol"
        customSelect
        value={v.pol}
        options={[
          { value: "M", label: "Muški" },
          { value: "Z", label: "Ženski" },
        ]}
        onChange={(x) => change("pol", x as WorkerInput["pol"])}
      />
      <Field
        label="Tip zaposlenja"
        customSelect
        value={v.tip_zaposlenja}
        options={[
          { value: "REDOVAN", label: "Redovan" },
          { value: "KONSULTANT", label: "Konsultant" },
        ]}
        onChange={(x) =>
          change("tip_zaposlenja", x as WorkerInput["tip_zaposlenja"])
        }
      />
      <Field
        label="Odjeljenje"
        customSelect
        value={v.odjeljenje_id || ""}
        options={departments.map((r) => ({ value: r.id, label: r.naziv }))}
        onChange={(x) => change("odjeljenje_id", Number(x))}
      />
      <Field
        label="Radno mjesto"
        customSelect
        value={v.radno_mjesto_id || ""}
        options={jobs.map((r) => ({ value: r.id, label: r.naziv }))}
        onChange={(x) => change("radno_mjesto_id", Number(x))}
      />
      <Field
        label="Rukovodilac"
        customSelect
        optional
        value={v.rukovodilac_id ?? ""}
        options={workers
          .filter((w) => w.id !== item?.id)
          .map((r) => ({ value: r.id, label: fullName(r) }))}
        onChange={(x) => change("rukovodilac_id", x ? Number(x) : null)}
      />
      {item && (
        <Toggle
          label="Aktivan"
          checked={v.aktivan}
          onChange={(x) => change("aktivan", x)}
        />
      )}
    </Drawer>
  );
}
