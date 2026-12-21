export type Money = number | string;
export type Flag = boolean | 0 | 1;
export type Role = "ADMIN" | "RADNIK";
export interface User {
  id: number;
  korisnicko_ime: string;
  uloga: Role;
  radnik_id: number | null;
  aktivan?: Flag;
  kreiran_at?: string;
}
export interface Catalog {
  id: number;
  sifra: string;
  naziv: string;
}
export type CatalogKind = "odjeljenja" | "radna-mjesta" | "jezici";
export interface WorkerInput {
  jmbg: string;
  sifra: string;
  ime: string;
  prezime: string;
  datum_zaposlenja: string;
  plata: Money;
  stimulacija: Money;
  pol: "M" | "Z";
  tip_zaposlenja: "REDOVAN" | "KONSULTANT";
  odjeljenje_id: number;
  radno_mjesto_id: number;
  rukovodilac_id: number | null;
}
export interface Worker extends WorkerInput {
  id: number;
  aktivan: Flag;
  odjeljenje: string;
  radno_mjesto: string;
  rukovodilac: string | null;
  bruto: Money;
}
export interface PaymentInput {
  radnik_id: number;
  datum_isplate: string;
  iznos: Money;
}
export interface Payment extends PaymentInput {
  id: number;
  ime: string;
  prezime: string;
  redni_broj: number;
  nacin_isplate: "RUCNA" | "AUTOMATSKA";
  obracunski_period: string | null;
}
export interface CertificateInput {
  radnik_id: number;
  jezik_id: number;
  govori: Flag;
  pise: Flag;
  cita: Flag;
}
export interface Certificate extends CertificateInput {
  ime: string;
  prezime: string;
  jezik: string;
}
export interface Anomaly {
  id: number;
  radnik_id: number;
  isplata_id: number | null;
  ime: string;
  prezime: string;
  tip: string;
  opis: string;
  ozbiljnost: string;
  datum_detekcije: string;
  rijesena: Flag;
}
export interface Audit {
  id: number;
  isplata_id: number;
  operacija: string;
  iznos: Money;
  vrijeme_operacije: string;
}
export interface Dashboard {
  aktivni_radnici: number;
  odjeljenja: number;
  isplaceno_mjesec: Money;
  otvorene_anomalije: number;
}
export interface Report {
  statistika: {
    broj_isplata: number;
    ukupno: Money;
    prosjek: Money;
    maksimum: Money;
  };
  isplate: Payment[];
}
export interface AccountInput {
  korisnicko_ime: string;
  lozinka: string;
  uloga: Role;
  radnik_id: number | null;
}
