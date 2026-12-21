import { useState } from "react";
import { ShieldCheck, UserRound } from "lucide-react";
import type { Worker, AccountInput, Role } from "../../../types/models";
import { Drawer } from "../../../components/ui/Drawer";
import { Field } from "../../../components/forms/Field";
import { fullName } from "../../../utils/format";
import { validateAccount } from "../validation/account.validation";

export function AccountForm({ workers, onClose, onSave, busy, error }: {
  workers: Worker[];
  onClose: () => void;
  onSave: (value: AccountInput) => void;
  busy: boolean;
  error: string;
}) {
  const [form, setForm] = useState<AccountInput>({
    korisnicko_ime: "", lozinka: "", uloga: "RADNIK", radnik_id: null,
  });
  const [message, setMessage] = useState("");
  const roles: { value: Role; label: string; description: string }[] = [
    { value: "RADNIK", label: "Radnik", description: "Pristup vlastitom kartonu i isplatama." },
    { value: "ADMIN", label: "Administrator", description: "Pristup administrativnim sekcijama." },
  ];
  return (
    <Drawer title="Novi korisnik" onClose={onClose} busy={busy} error={message || error}
      onSave={() => {
        const value = { ...form, korisnicko_ime: form.korisnicko_ime.trim() };
        const problem = validateAccount(value);
        setMessage(problem);
        if (!problem && !busy) onSave(value);
      }}>
      <div className="account-form-section">
        <h3>Podaci za prijavu</h3>
        <Field label="Korisničko ime" value={form.korisnicko_ime} disabled={busy}
          onChange={(value) => setForm({ ...form, korisnicko_ime: value })}/>
        <Field label="Lozinka" type="password" value={form.lozinka} disabled={busy}
          onChange={(value) => setForm({ ...form, lozinka: value })}/>
        <p className="account-form-help">Lozinka mora sadržavati između 10 i 128 znakova.</p>
      </div>
      <div className="account-form-section">
        <h3>Uloga i pristup</h3>
        <div className="account-role-options">
          {roles.map((role) => (
            <button key={role.value} type="button" disabled={busy}
              aria-pressed={form.uloga === role.value}
              className={form.uloga === role.value ? "selected" : ""}
              onClick={() => setForm({ ...form, uloga: role.value })}>
              {role.value === "ADMIN" ? <ShieldCheck size={21}/> : <UserRound size={21}/>}
              <span><strong>{role.label}</strong><span>{role.description}</span></span>
              <i/>
            </button>
          ))}
        </div>
        <Field label={form.uloga === "ADMIN" ? "Povezani radnik (opcionalno)" : "Povezani radnik"}
          optional customSelect disabled={busy} value={form.radnik_id ?? ""}
          options={workers.map((worker) => ({ value: worker.id, label: fullName(worker) + " · " + worker.sifra }))}
          onChange={(value) => setForm({ ...form, radnik_id: value ? Number(value) : null })}/>
        <p className="account-form-help">{workers.length
          ? "Prikazani su radnici koji još nemaju korisnički račun."
          : "Nema radnika bez korisničkog računa."}</p>
      </div>
    </Drawer>
  );
}
