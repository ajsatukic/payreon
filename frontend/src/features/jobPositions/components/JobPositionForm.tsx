import { useState } from "react";
import { Drawer } from "../../../components/ui/Drawer";
import { Field } from "../../../components/forms/Field";
import type { Catalog } from "../../../types/models";

export function JobPositionForm({ item, busy, error, onClose, onSave }: {
  item: Catalog | null; busy: boolean; error: string;
  onClose: () => void; onSave: (value: Omit<Catalog, "id">) => void;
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
    <Drawer title={item ? "Uredi radno mjesto" : "Novo radno mjesto"}
      busy={busy} error={validation || error} onClose={onClose} onSave={save}>
      <Field label="Šifra radnog mjesta" value={sifra} onChange={setSifra} pattern=".{1,20}" />
      <Field label="Naziv radnog mjesta" value={naziv} onChange={setNaziv} pattern=".{1,100}" />
    </Drawer>
  );
}
