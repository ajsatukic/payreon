import { Search, X } from "lucide-react";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import type { Payment } from "../../../types/models";
import { monthOptions, type LedgerFilters } from "../utils/ledger";

export function PaymentLedgerFilters({ rows, filters, onChange, onReset }: {
  rows: Payment[];
  filters: LedgerFilters;
  onChange: (filters: LedgerFilters) => void;
  onReset: () => void;
}) {
  return (
    <div className="payment-ledger-filters">
      <label className="payment-ledger-search"><Search size={16}/><input aria-label="Pretraži isplate" placeholder="Radnik ili broj isplate..."
        value={filters.search} onChange={e => onChange({ ...filters, search: e.target.value })}/></label>
      <div className="payment-ledger-selects">
        <CustomSelect label="Način isplate" value={filters.method} options={[{value:"",label:"Sve isplate"},{value:"AUTOMATSKA",label:"Automatske"},{value:"RUCNA",label:"Ručne"}]} onChange={method => onChange({...filters,method})}/>
        <CustomSelect label="Datum isplate" value={filters.date} options={[{value:"",label:"Svi datumi isplate"},...monthOptions(rows,"datum_isplate")]} onChange={date => onChange({...filters,date})}/>
        <CustomSelect label="Obračunski period" value={filters.period} options={[{value:"",label:"Svi obračunski periodi"},...monthOptions(rows,"obracunski_period")]} onChange={period => onChange({...filters,period})}/>
        {Object.values(filters).some(Boolean) && <button type="button" className="payment-ledger-reset" onClick={onReset}><X size={14}/> Poništi</button>}
      </div>
    </div>
  );
}
