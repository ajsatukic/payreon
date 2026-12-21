import { useState } from "react";
import { Drawer } from "../../../components/ui/Drawer";
import { Field } from "../../../components/forms/Field";
import type { Catalog } from "../../../types/models";
export function CatalogForm({
  item,
  onClose,
  onSave,
  busy,
  error,
}: {
  item: Catalog | null;
  onClose: () => void;
  onSave: (v: Omit<Catalog, "id">) => void;
  busy: boolean;
  error: string;
}) {
  const [sifra, setSifra] = useState(item?.sifra ?? ""),
    [naziv, setNaziv] = useState(item?.naziv ?? "");
  return (
    <Drawer
      title={item ? "Uredi zapis" : "Novi zapis"}
      onClose={onClose}
      onSave={() => onSave({ sifra: sifra.trim(), naziv: naziv.trim() })}
      busy={busy}
      error={error}
    >
      <Field label="Šifra" value={sifra} onChange={setSifra} pattern=".{1,20}" />
      <Field label="Naziv" value={naziv} onChange={setNaziv} pattern=".{1,100}" />
    </Drawer>
  );
}
