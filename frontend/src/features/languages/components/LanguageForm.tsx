import { useState } from "react";
import { Drawer } from "../../../components/ui/Drawer";
import { Field } from "../../../components/forms/Field";
import type { Catalog } from "../../../types/models";
import { LanguageFlag } from "./LanguageFlag";

export function LanguageForm({ item, busy, error, onClose, onSave }: {
  item: Catalog | null; busy: boolean; error: string; onClose: () => void;
  onSave: (value: Omit<Catalog, "id">) => void;
}) {
  const [sifra, setSifra] = useState(item?.sifra ?? "");
  const [naziv, setNaziv] = useState(item?.naziv ?? "");
  const [validation, setValidation] = useState("");
  function save() {
    const value = { sifra: sifra.trim(), naziv: naziv.trim() };
    if (!value.sifra || !value.naziv || value.sifra.length > 20 || value.naziv.length > 100) {
      setValidation("Unesite šifru (do 20 znakova) i naziv (do 100 znakova).");
      return;
    }
    setValidation("");
    onSave(value);
  }

  return (
    <Drawer title={item ? "Uredi jezik" : "Novi jezik"} busy={busy} error={validation || error}
      onClose={onClose} onSave={save}>
      <div className="language-form-preview"><LanguageFlag name={naziv} /><strong>{naziv.trim() || "Novi jezik"}</strong></div>
      <Field label="Šifra jezika" value={sifra} onChange={setSifra} pattern=".{1,20}" />
      <Field label="Naziv jezika" value={naziv} onChange={setNaziv} pattern=".{1,100}" />
    </Drawer>
  );
}
