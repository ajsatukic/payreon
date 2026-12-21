# Karton isplate – backend

Python 3.11+ (preporuceno 3.12), MySQL 8.0. Pokrenuti iz direktorija backend.

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_hex(32))"
```
U .env upisati MySQL lozinku i generisani JWT_SECRET. Ne slati .env na GitHub.

```powershell
.\.venv\Scripts\python.exe create_admin.py
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```
Swagger: http://127.0.0.1:8000/docs. Health: /api/health.
POST /api/auth/login sa korisnicko_ime i lozinka; kopirati access_token u Authorize (bez prefiksa Bearer). Testirati GET /api/auth/me, /api/radnici, /api/isplate, /api/izvjestaji?od=2026-01-01&do=2026-12-31.
Katalozi: /api/katalozi/odjeljenja, /api/katalozi/radna-mjesta, /api/katalozi/jezici.
SQL procedure ostaju izvor obracuna, izvjestaja i automatskih isplata. Generisanje mjesecnih isplata i provjera anomalija mijenjaju bazu; ne pokretati bez namjere. Mjesecna obrada moze djelimicno uspjeti jer SQL procedura potvrđuje svaku isplatu zasebno. Ponovno pokretanje preskace vec evidentirane automatske isplate.
Root je samo lokalna razvojna opcija; za produkciju koristiti ograniceni MySQL racun. JWT vrijedi dva sata; odjava na klijentu brise token. Nema javne registracije. API nije integracijski testiran na stvarnom MySQL serveru. Provjera ciklusa rukovodilaca u aplikaciji nije zastita od konkurentnih izmjena.
