import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, ArrowUp, ArrowUpDown, Zap, HandCoins, ChevronLeft, ChevronRight } from "lucide-react";
import type { Payment } from "../../../types/models";
import { CustomSelect } from "../../../components/ui/CustomSelect";
import { paymentDate, paymentMoney, periodLabel } from "../utils/ledger";

type Sort = "name" | "number" | "date" | "amount";
export function PaymentLedger({ rows, admin }: { rows: Payment[]; admin: boolean }) {
  const [page,setPage] = useState(0);
  const [size,setSize] = useState(10);
  const [sort,setSort] = useState<Sort>("date");
  const [asc,setAsc] = useState(false);
  const sorted = [...rows].sort((a,b) => {
    let value = 0;
    if (sort === "name") value = (a.prezime + " " + a.ime).localeCompare(b.prezime + " " + b.ime,"bs");
    if (sort === "number") value = a.redni_broj - b.redni_broj;
    if (sort === "date") value = a.datum_isplate.localeCompare(b.datum_isplate) || a.id - b.id;
    if (sort === "amount") value = Number(a.iznos) - Number(b.iznos);
    return asc ? value : -value;
  });
  const pages = Math.max(1,Math.ceil(rows.length / size));
  const current = Math.min(page,pages-1);
  function heading(key: Sort,label: string) {
    return <button type="button" onClick={() => {setAsc(sort === key ? !asc : true);setSort(key);setPage(0);}} className="payment-sort">
      {label}{sort === key ? asc ? <ArrowUp size={12}/> : <ArrowDown size={12}/> : <ArrowUpDown size={11}/>}
    </button>;
  }
  return <>
    <div className="payment-ledger-scroll">
      <table className="payment-ledger-table">
        <thead><tr><th>{heading("name","Radnik")}</th><th>{heading("number","Broj isplate")}</th><th>{heading("date","Datum isplate")}</th><th>Obračunski period</th><th>Način</th><th>{heading("amount","Iznos")}</th></tr></thead>
        <tbody>{sorted.slice(current*size,(current+1)*size).map(row => <tr key={row.id}>
          <td><div className="payment-person"><span className="payment-person-avatar">{(row.ime.charAt(0)+row.prezime.charAt(0)).toUpperCase()}</span>
            {admin ? <Link to={"/radnici/"+row.radnik_id}>{row.ime} {row.prezime}<ArrowUpRight size={12}/></Link> : <strong>{row.ime} {row.prezime}</strong>}</div></td>
          <td className="payment-muted">#{row.redni_broj}</td>
          <td>{paymentDate(row.datum_isplate)}</td>
          <td className="payment-muted">{row.obracunski_period ? periodLabel(row.obracunski_period.slice(0,7)) : "—"}</td>
          <td><span className={"payment-method "+(row.nacin_isplate==="AUTOMATSKA"?"automatic":"manual")}>
            {row.nacin_isplate==="AUTOMATSKA"?<Zap size={13}/>:<HandCoins size={13}/>}
            {row.nacin_isplate==="AUTOMATSKA"?"Automatska":"Ručna"}</span></td>
          <td className="payment-amount">{paymentMoney(row.iznos)}</td>
        </tr>)}</tbody>
      </table>
      {!rows.length && <div className="payment-empty"><HandCoins size={30}/><strong>Nema isplata za prikaz.</strong><p>Promijenite filtere ili pretragu.</p></div>}
    </div>
    <div className="payment-pagination"><span>Prikaz {rows.length?current*size+1:0}–{Math.min((current+1)*size, rows.length)} od {rows.length} isplata</span>
      <div><CustomSelect label="Isplata po stranici" value={size} options={[10,20,50].map(value=>({value,label:value+" / stranici"}))} onChange={value=>{setSize(Number(value));setPage(0);}}/>
        <button type="button" aria-label="Prethodna stranica" disabled={current===0} onClick={()=>setPage(current-1)}><ChevronLeft size={16}/></button>
        <span>{current+1}/{pages}</span><button type="button" aria-label="Sljedeća stranica" disabled={current===pages-1} onClick={()=>setPage(current+1)}><ChevronRight size={16}/></button></div>
    </div>
  </>;
}
