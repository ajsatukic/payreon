import { useState } from "react";
import { Calculator, Plus } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useMutation } from "../../../hooks/useMutation";
import { paymentsService } from "../services/payments.service";
import { usePayments } from "../hooks/usePayments";
import { PaymentForm } from "../components/PaymentForm";
import { MonthlyPaymentControl } from "../components/MonthlyPaymentControl";
import { PaymentLedger } from "../components/PaymentLedger";
import { PaymentLedgerFilters } from "../components/PaymentLedgerFilters";
import { PaymentSummary } from "../components/PaymentSummary";
import { filterPayments, type LedgerFilters } from "../utils/ledger";
import { Feedback } from "../../../components/ui/Feedback";
import "../../../styles/payment-ledger.css";

const emptyFilters = { search:"",method:"",date:"",period:"" };
export function PaymentsPage() {
  const { user } = useAuth();
  const admin = user?.uloga === "ADMIN";
  const query = usePayments(admin);
  const mutation = useMutation();
  const [filters,setFilters] = useState<LedgerFilters>(emptyFilters);
  const [open,setOpen] = useState(false);
  const [calculation,setCalculation] = useState(false);
  const payments = query.data?.payments ?? [];
  const workers = query.data?.workers ?? [];
  const rows = filterPayments(payments,filters);
  const busy = query.loading || mutation.busy;
  async function generate(period:string) {
    const success = await mutation.run(() => paymentsService.generate(period), () => {
      setCalculation(false);
      setFilters({...emptyFilters, method:"AUTOMATSKA", period});
    });
    // Procedura može upisati dio radnika prije greške; osvježi stvarno stanje.
    if (!success) await query.reload();
  }
  return <div className="payment-ledger-page">
    <Feedback loading={busy} error={query.error || (!open ? mutation.error : "")} notice={mutation.notice}/>
    {query.data && <>
      <div className="payment-heading"><div><h2>{admin?"Evidencija isplata":"Pregled mojih isplata"}</h2><p>Pregled iznosa, datuma isplate i obračunskih perioda.</p></div>
        {admin && <div className="payment-heading-actions">
          <button type="button" disabled={busy} aria-expanded={calculation} onClick={()=>{mutation.clear();setCalculation(!calculation);}}><Calculator size={17}/> Mjesečni obračun</button>
          <button type="button" className="primary" disabled={busy} onClick={()=>{mutation.clear();setOpen(true);}}><Plus size={17}/> Nova isplata</button>
        </div>}
      </div>
      {admin && calculation && <MonthlyPaymentControl workers={workers} payments={payments} busy={busy} onClose={()=>setCalculation(false)} onGenerate={period=>void generate(period)}/>}
      <PaymentSummary rows={rows}/>
      <section className="payment-ledger-panel">
        <PaymentLedgerFilters rows={payments} filters={filters} onChange={setFilters} onReset={()=>setFilters(emptyFilters)}/>
        <PaymentLedger key={JSON.stringify(filters)} rows={rows} admin={admin}/>
      </section>
      {admin && open && <PaymentForm workers={workers} busy={mutation.busy} error={mutation.error}
        onClose={()=>{setOpen(false);mutation.clear();}} onSave={value=>void mutation.run(()=>paymentsService.create(value),()=>{setOpen(false);setFilters(emptyFilters);})}/>}
    </>}
  </div>;
}
