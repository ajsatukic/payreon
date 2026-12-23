# Payreon – sistem za evidenciju isplata i upravljanje podacima o radnicima

Studentska full-stack aplikacija za predmet Baze podataka. React i TypeScript na klijentu, FastAPI na serveru i MySQL 8.0 za podatke i SQL poslovnu logiku.

## Struktura

- `database/` – model baze, funkcije, procedure, triggeri, događaji, demo podaci i SQL testovi.
- `backend/` – FastAPI, autentifikacija i pristup bazi.
- `frontend/` – React aplikacija i klijentski testovi.

## Pokretanje na Windowsu

Za novu demonstracijsku bazu izvršiti u MySQL Workbenchu redom: `schema.sql`, `functions.sql`, `procedures.sql`, `triggers.sql`, `seed.sql`, `events.sql`. Po želji dodati `demo-data.sql` i `payreon-demo-korisnici.sql` (samo za demonstracijske podatke). SQL testove pokretati na testnoj bazi. Događaji su inicijalno isključeni. Ne pokretati ponovo skripte nad postojećom bazom samo radi pokretanja aplikacije.

Iz glavnog direktorija:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
cd backend
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Korak kopiranja .env izvesti samo ako .env ne postoji. Postaviti vlastite pristupne podatke za MySQL i JWT_SECRET (najmanje 32 znaka). Za novu bazu kreirati administratora pomoću `python create_admin.py`, zatim:

```powershell
python -m uvicorn app.main:app --reload
```

U drugom terminalu iz glavnog direktorija:

```powershell
cd frontend
npm ci
npm run dev
```

Otvoriti http://localhost:5173. Swagger: http://127.0.0.1:8000/docs.

## Provjere

U frontend direktoriju: `npm run typecheck`, `npm run build`, `npm test`. Za ručnu provjeru vidi `frontend/TESTIRANJE.md`.

Ne objavljivati .env, lozinke, JWT tajne, virtualno okruženje ili stvarne podatke zaposlenih.
