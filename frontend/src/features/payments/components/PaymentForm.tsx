import { useState } from "react";
import type { Worker, PaymentInput } from "../../../types/models";
import { Drawer } from "../../../components/ui/Drawer";
import { Field } from "../../../components/forms/Field";
import { today, fullName } from "../../../utils/format";
import { validatePayment } from "../validation/payment.validation";
export function PaymentForm({
  workers,
  onClose,
  onSave,
  busy,
  error,
}: {
  workers: Worker[];
  onClose: () => void;
  onSave: (v: PaymentInput) => void;
  busy: boolean;
  error: string;
}) {
  const [v, setForm] = useState<PaymentInput>({
      radnik_id: 0,
      datum_isplate: today() + "T12:00",
      iznos: "",
    }),
    [message, setMessage] = useState("");
  return (
    <Drawer
      title="Nova isplata"
      onClose={onClose}
      busy={busy}
      error={message || error}
      onSave={() => {
        const e = validatePayment(v);
        setMessage(e);
        if (!e) onSave(v);
      }}
    >
      <Field
        label="Radnik"
        customSelect
        optional
        value={v.radnik_id || ""}
        options={workers.map((w) => ({ value: w.id, label: fullName(w) }))}
        onChange={(x) => setForm({ ...v, radnik_id: Number(x) })}
      />
      <Field
        label="Datum i vrijeme"
        type="datetime-local"
        value={v.datum_isplate}
        onChange={(x) => setForm({ ...v, datum_isplate: x })}
      />
      <Field
        label="Iznos (KM)"
        type="number"
        min=".01"
        value={v.iznos}
        onChange={(x) => setForm({ ...v, iznos: x })}
      />
    </Drawer>
  );
}
