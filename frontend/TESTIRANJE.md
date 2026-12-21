# Ručna funkcionalna provjera

Testirati na demonstracijskim podacima, ne na stvarnim osjetljivim podacima.
Brisanje i SQL obračun mijenjaju bazu; pokretati samo kada je namjera jasna.

1. Backend: GET http://127.0.0.1:8000/api/health -> status ok.
2. Prijava: ispravna lozinka otvara dashboard; pogrešna prikazuje grešku.
3. Dashboard: zbir tekućeg mjeseca, broj radnika, grafikoni, heatmap i transakcije odgovaraju bazi.
4. Radnici: pretraga, filter odjeljenja/statusa, sortiranje, otvaranje dosjea, dodavanje, izmjena, deaktivacija.
5. Katalozi: unos/izmjena/brisanje testnog zapisa koji nije povezan s radnikom.
6. Isplate: ručni unos, provjera dnevnika, zabrana negativnog iznosa; automatska obrada zatvorenog mjeseca samo namjerno.
7. Certifikati: dodavanje, izmjena sposobnosti i brisanje testnog certifikata.
8. Izvještaji: validan period, zbir/prosjek/maksimum; nevalidan period mora prikazati grešku.
9. Anomalije: namjerno pokrenuti SQL provjeru na testnoj bazi; označavanje riješene.
10. Korisnici: kreirati testni radnički račun i prijaviti se. Provjeriti da nema admin stranica ni drugih radnika (uključujući pokušaj direktne hash rute).
11. Odjava, ponovno učitavanje stranice, Ctrl+K, mobilni prikaz.
12. Za neuspjeli API zahtjev provjeriti Network i FastAPI terminal. Ne dijeliti tokene i lozinke.
