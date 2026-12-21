# Atlantic Luxe — Payroll Intelligence (v2)

Modularni React frontend za postojeći FastAPI + MySQL projekat Karton isplate.
Dizajn i paleta ostaju isti: Midnight Navy, Atlantic Blue, Sea Mint, Aqua Mist i Cloud.

## Instalacija na Windowsu

1. Zaustavi stari frontend (Ctrl+C u terminalu s Vite serverom). Backend i MySQL mogu ostati pokrenuti.
2. U glavnom direktoriju projekta preimenuj postojeći folder frontend u frontend-stari (rezervna kopija).
3. Raspakuj ZIP u glavni direktorij projekta, tako da frontend/package.json postoji.
4. Otvori PowerShell u novom frontend direktoriju i pokreni:

```powershell
cd "$HOME\OneDrive\Desktop\karton-isplate\frontend"
npm ci
npm run dev
```

Ako backend nije pokrenut, u drugom terminalu iz glavnog foldera projekta:

```powershell
.\.venv\Scripts\Activate.ps1
cd backend
python -m uvicorn app.main:app --reload
```

Otvori http://localhost:5173 i prijavi se postojećim korisničkim računom.
Proxy u vite.config.ts prosljeđuje /api na http://127.0.0.1:8000. Nema potrebe mijenjati
.env backenda, ponovo izvršavati SQL ili kreirati administratora.

## Struktura

- src/main.tsx: ulazna tačka, učitava App i stilove.
- src/app: App, rute i zaštita prema korisničkoj ulozi.
- src/context: prijava, odjava i stanje prijavljenog korisnika.
- src/api: zajednička fetch funkcija i JWT.
- src/types: TypeScript modeli prema FastAPI odgovorima i Pydantic zahtjevima.
- src/hooks: jednostavni hookovi za dohvat i izmjene podataka.
- src/layouts: navigacija, naslovna traka, login i radni prostor.
- src/components: zajedničke tabele, forme, paneli i povratne informacije.
- src/features: zasebni moduli, stranice, komponente, servisi, validacije i hookovi.
- src/styles: zajednički stilovi, layout, dashboard, login, responzivnost.
- src/utils: formatiranje datuma i novca.

Koristi React Router (hash rute), React state i obični fetch. Nema dodatnog sloja
Axios/TanStack Query/Zod/shadcn, radi jednostavnijeg studentskog koda.
Zajedničke komponente ponovo se koriste tamo gdje je to prirodno (katalozi, tabele, forme).
Backend ostaje autoritativan za autorizaciju i finansijske izvještaje.

## Provjere

```powershell
npm run typecheck
npm run build
npm run test
```

Sve tri provjere uspješno su izvršene u razvojnom okruženju prije isporuke.
Testovi pokrivaju validaciju i nekoliko API poziva s lažnim HTTP odgovorima. Build prijavljuje upozorenja biblioteka Motion/React Router i veličine JS paketa, ali završava uspješno.
API ugovor je pregledan prema postojećoj arhivi backenda. Nije pokrenut stvarni MySQL
server korisnice. Automatizovana browser provjera nije mogla početi zbog nedostajućeg Chromiuma.
Nakon instalacije prođi TESTIRANJE.md.

## Napomene

- Kalendar isplata i grafikoni koriste podatke iz API-ja, bez demonstracijskih brojeva.
- Raspodjela po odjeljenjima koristi trenutna odjeljenja radnika, kao u starom frontendu.
- Ctrl+K pretražuje nazive stranica, ne sve zapise u bazi.
- Karton radnika koristi SQL funkciju za ukupno isplaćeni iznos.
- Izvještaji se računaju u SQL proceduri.
- Automatski događaji u MySQL-u nisu aktivirani ovim frontendom.
- Za produkciju je potrebno HTTPS, sigurnosno testiranje i server koji prosljeđuje /api.
