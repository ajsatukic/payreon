import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { Certificate } from "../../../types/models";
import { useAuth } from "../../../context/AuthContext";
import { useCertificates } from "../hooks/useCertificates";
import { useMutation } from "../../../hooks/useMutation";
import { certificatesService } from "../services/certificates.service";
import { CertificatesTable } from "../components/CertificatesTable";
import { CertificateForm } from "../components/CertificateForm";
import { CertificateFilters, type SkillFilter } from "../components/CertificateFilters";
import { Feedback } from "../../../components/ui/Feedback";
import { RowActions } from "../../../components/common/RowActions";
import { fullName } from "../../../utils/format";
import "../../../styles/certificates.css";

export function CertificatesPage() {
  const { user } = useAuth();
  const admin = user?.uloga === "ADMIN";
  const query = useCertificates(admin);
  const mutation = useMutation();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState<SkillFilter>("all");
  const [editing, setEditing] = useState<Certificate | null | undefined>();

  const rows = query.data?.rows ?? [];
  const languages = admin
    ? (query.data?.languages ?? []).map((l) => ({ value: l.id, label: l.naziv }))
    : Array.from(new Map(rows.map((r) => [r.jezik_id, r.jezik])), ([value, label]) => ({ value, label }));
  const requested = params.get("jezik") ?? "";
  const language = languages.some((l) => String(l.value) === requested) ? requested : "";
  const visible = rows.filter((r) =>
    (!language || r.jezik_id === Number(language)) &&
    (skill === "all" || Boolean(r[skill])) &&
    (fullName(r) + " " + r.jezik).toLowerCase().includes(search.trim().toLowerCase())
  );

  function edit(item: Certificate | null) {
    mutation.clear();
    setEditing(item);
  }

  return (
    <section className="certificates-panel">
      <Feedback loading={query.loading} error={query.error || mutation.error} notice={mutation.notice} />
      <CertificateFilters search={search} language={language} languages={languages} skill={skill}
        admin={admin} busy={mutation.busy}
        onSearch={setSearch} onLanguage={(value) => {
          const next = new URLSearchParams(params);
          if (value) next.set("jezik", value);
          else next.delete("jezik");
          setParams(next, { replace: true });
        }} onSkill={setSkill} onAdd={() => edit(null)} />
      <div className="certificate-table-heading">
        <h2>Jezičke kompetencije <span>{visible.length}</span></h2>
        <div className="certificate-legend">
          <span><i className="yes" /> Evidentirano</span>
          <span><i /> Nije evidentirano</span>
        </div>
      </div>
      <CertificatesTable rows={visible} admin={admin}
        actions={admin ? (r) => (
          <RowActions onEdit={() => edit(r)}
            onDelete={() => { if (!mutation.busy) void mutation.run(() => certificatesService.remove(r)); }} />
        ) : undefined} />
      {admin && editing !== undefined && (
        <CertificateForm item={editing} workers={query.data?.workers ?? []}
          languages={query.data?.languages ?? []} error={mutation.error} busy={mutation.busy}
          onClose={() => setEditing(undefined)}
          onSave={(v) => void mutation.run(() => certificatesService.save(v, !!editing), () => setEditing(undefined))} />
      )}
    </section>
  );
}
