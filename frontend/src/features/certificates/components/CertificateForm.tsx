import { useState } from "react";
import type {
  Certificate,
  CertificateInput,
  Worker,
  Catalog,
} from "../../../types/models";
import { Drawer } from "../../../components/ui/Drawer";
import { Field, Toggle } from "../../../components/forms/Field";
import { fullName } from "../../../utils/format";
import { validateCertificate } from "../validation/certificate.validation";
export function CertificateForm({
  item,
  workers,
  languages,
  onClose,
  onSave,
  busy,
  error,
}: {
  item: Certificate | null;
  workers: Worker[];
  languages: Catalog[];
  onClose: () => void;
  onSave: (v: CertificateInput) => void;
  busy: boolean;
  error: string;
}) {
  const [v, setForm] = useState<CertificateInput>(
      item
        ? {
            radnik_id: item.radnik_id,
            jezik_id: item.jezik_id,
            govori: !!item.govori,
            pise: !!item.pise,
            cita: !!item.cita,
          }
        : {
            radnik_id: 0,
            jezik_id: 0,
            govori: false,
            pise: false,
            cita: false,
          },
    ),
    [msg, setMessage] = useState("");
  return (
    <Drawer
      title={item ? "Uredi certifikat" : "Novi certifikat"}
      onClose={onClose}
      busy={busy}
      error={msg || error}
      onSave={() => {
        const e = validateCertificate(v);
        setMessage(e);
        if (!e) onSave(v);
      }}
    >
      <Field
        label="Radnik"
        customSelect
        value={v.radnik_id || ""}
        disabled={!!item}
        options={workers.map((w) => ({ value: w.id, label: fullName(w) }))}
        onChange={(x) => setForm({ ...v, radnik_id: Number(x) })}
      />
      <Field
        label="Jezik"
        customSelect
        value={v.jezik_id || ""}
        disabled={!!item}
        options={languages.map((w) => ({ value: w.id, label: w.naziv }))}
        onChange={(x) => setForm({ ...v, jezik_id: Number(x) })}
      />
      {(["govori", "pise", "cita"] as const).map((k, i) => (
        <Toggle
          key={k}
          label={["Govori", "Piše", "Čita"][i]}
          checked={!!v[k]}
          onChange={(x) => setForm({ ...v, [k]: x })}
        />
      ))}
    </Drawer>
  );
}
