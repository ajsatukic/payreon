from datetime import date
import logging
import mysql.connector
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from .db import query, execute, procedure, settings
from .schemas import Login, Account, Catalog, Worker, WorkerUpdate, Payment, Certificate
from .auth import passwords, token, current_user, admin, worker_access

app=FastAPI(title='Karton isplate radnika',version='1.0.0')
app.add_middleware(CORSMiddleware,allow_origins=[settings.cors_origin],allow_methods=['*'],allow_headers=['*'])

@app.exception_handler(mysql.connector.Error)
def db_error(request, exc):
    if exc.errno in (1062,1451,1452): return JSONResponse(status_code=409,content={'detail':'Duplikat ili ogranicenje povezanih podataka'})
    if exc.errno in (1048,1264,1406,1644,3819): return JSONResponse(status_code=422,content={'detail':exc.msg if exc.errno==1644 else 'Neispravni podaci'})
    logging.exception('MySQL error',exc_info=exc)
    return JSONResponse(status_code=500,content={'detail':'Greska baze podataka'})

def one(rows):
    if not rows: raise HTTPException(404,'Zapis nije pronadjen')
    return rows[0]

def changed(result):
    if not result['affected']: raise HTTPException(404,'Zapis nije pronadjen ili nije promijenjen')
    return result

@app.get('/api/health')
def health():
    query('SELECT 1')
    return {'status':'ok'}

@app.post('/api/auth/login')
def login(data:Login):
    rows=query('SELECT * FROM korisnik WHERE korisnicko_ime=%s AND aktivan=1',(data.korisnicko_ime,))
    if not rows or not passwords.verify(data.lozinka,rows[0]['lozinka_hash']): raise HTTPException(401,'Pogresno korisnicko ime ili lozinka')
    user=rows[0]
    return {'access_token':token(user),'token_type':'bearer','user':{k:user[k] for k in ('id','korisnicko_ime','uloga','radnik_id')}}

@app.get('/api/auth/me')
def me(user=Depends(current_user)): return user

@app.post('/api/korisnici',status_code=201)
def create_account(data:Account,user=Depends(admin)):
    return execute('INSERT INTO korisnik(korisnicko_ime,lozinka_hash,uloga,radnik_id) VALUES(%s,%s,%s,%s)',(data.korisnicko_ime,passwords.hash(data.lozinka),data.uloga,data.radnik_id))

@app.get('/api/korisnici')
def accounts(user=Depends(admin)):
    return query('SELECT id,korisnicko_ime,uloga,radnik_id,aktivan,kreiran_at FROM korisnik ORDER BY id')

CATALOGS={'odjeljenja':'odjeljenje','radna-mjesta':'radno_mjesto','jezici':'jezik'}
def catalog_table(kind):
    if kind not in CATALOGS: raise HTTPException(404,'Nepoznat katalog')
    return CATALOGS[kind]

@app.get('/api/katalozi/{kind}')
def catalogs(kind:str,user=Depends(admin)):
    return query(f'SELECT * FROM {catalog_table(kind)} ORDER BY naziv')

@app.post('/api/katalozi/{kind}',status_code=201)
def add_catalog(kind:str,data:Catalog,user=Depends(admin)):
    return execute(f'INSERT INTO {catalog_table(kind)}(sifra,naziv) VALUES(%s,%s)',(data.sifra,data.naziv))

@app.put('/api/katalozi/{kind}/{id}')
def update_catalog(kind:str,id:int,data:Catalog,user=Depends(admin)):
    table=catalog_table(kind); one(query(f'SELECT id FROM {table} WHERE id=%s',(id,)))
    return execute(f'UPDATE {table} SET sifra=%s,naziv=%s WHERE id=%s',(data.sifra,data.naziv,id))

@app.delete('/api/katalozi/{kind}/{id}')
def delete_catalog(kind:str,id:int,user=Depends(admin)):
    return changed(execute(f'DELETE FROM {catalog_table(kind)} WHERE id=%s',(id,)))

WORKER_SELECT='SELECT r.*,o.naziv AS odjeljenje,m.naziv AS radno_mjesto, CONCAT(s.ime,\' \',s.prezime) AS rukovodilac,fn_bruto_isplata(r.plata,r.stimulacija,r.tip_zaposlenja) AS bruto FROM radnik r JOIN odjeljenje o ON o.id=r.odjeljenje_id JOIN radno_mjesto m ON m.id=r.radno_mjesto_id LEFT JOIN radnik s ON s.id=r.rukovodilac_id'
FIELDS=('jmbg','sifra','ime','prezime','datum_zaposlenja','plata','stimulacija','pol','tip_zaposlenja','odjeljenje_id','radno_mjesto_id','rukovodilac_id')

@app.get('/api/radnici')
def workers(q:str='',odjeljenje_id:int|None=None,aktivan:bool|None=None,user=Depends(admin)):
    like=f'%{q}%'
    return query(WORKER_SELECT+' WHERE (r.ime LIKE %s OR r.prezime LIKE %s OR r.sifra LIKE %s) AND (%s IS NULL OR r.odjeljenje_id=%s) AND (%s IS NULL OR r.aktivan=%s) ORDER BY r.prezime,r.ime',(like,like,like,odjeljenje_id,odjeljenje_id,aktivan,aktivan))

@app.post('/api/radnici',status_code=201)
def add_worker(data:Worker,user=Depends(admin)):
    procedure('sp_dodaj_radnika',tuple(getattr(data,k) for k in FIELDS))
    return one(query(WORKER_SELECT+' WHERE r.sifra=%s',(data.sifra,)))

@app.get('/api/radnici/{id}')
def worker(id:int,user=Depends(current_user)):
    worker_access(user,id)
    return one(query(WORKER_SELECT+' WHERE r.id=%s',(id,)))

@app.put('/api/radnici/{id}')
def update_worker(id:int,data:WorkerUpdate,user=Depends(admin)):
    one(query('SELECT id FROM radnik WHERE id=%s',(id,)))
    # Prevent self-reference and cycles in the supervisor chain.
    seen={id}; supervisor=data.rukovodilac_id
    while supervisor is not None:
        if supervisor in seen: raise HTTPException(422,'Ciklus rukovodilaca')
        seen.add(supervisor)
        supervisor=one(query('SELECT rukovodilac_id FROM radnik WHERE id=%s',(supervisor,)))['rukovodilac_id']
    return execute('UPDATE radnik SET '+','.join(k+'=%s' for k in FIELDS)+',aktivan=%s WHERE id=%s',tuple(getattr(data,k) for k in FIELDS)+(data.aktivan,id))

@app.delete('/api/radnici/{id}')
def delete_worker(id:int,user=Depends(admin)):
    return changed(execute('DELETE FROM radnik WHERE id=%s',(id,)))

@app.get('/api/isplate')
def payments(radnik_id:int|None=None,user=Depends(current_user)):
    if user['uloga']=='RADNIK':
        if radnik_id is not None: worker_access(user,radnik_id)
        radnik_id=user['radnik_id']
        if radnik_id is None: raise HTTPException(403,'Racun nije povezan s radnikom')
    return query('SELECT i.*,r.ime,r.prezime FROM isplata i JOIN radnik r ON r.id=i.radnik_id WHERE (%s IS NULL OR i.radnik_id=%s) ORDER BY i.datum_isplate DESC,i.id DESC',(radnik_id,radnik_id))

@app.post('/api/isplate',status_code=201)
def add_payment(data:Payment,user=Depends(admin)):
    if data.datum_isplate.tzinfo is not None: raise HTTPException(422,'Unesite lokalno vrijeme bez vremenske zone')
    procedure('sp_evidentiraj_isplatu',(data.radnik_id,data.datum_isplate,data.iznos,'RUCNA',None))
    return {'message':'Isplata evidentirana'}

@app.post('/api/isplate/generisi')
def generate(period:date,user=Depends(admin)):
    procedure('sp_generisi_mjesecne_isplate',(period,))
    return {'message':'Obrada zavrsena'}

@app.get('/api/isplate/log')
def logs(user=Depends(admin)): return query('SELECT * FROM log_isplata ORDER BY id DESC')

@app.get('/api/radnici/{id}/ukupno')
def total(id:int,od:date,do:date,user=Depends(current_user)):
    worker_access(user,id)
    if od>do: raise HTTPException(422,'Neispravan period')
    one(query('SELECT id FROM radnik WHERE id=%s',(id,)))
    return one(query('SELECT fn_ukupno_isplaceno(%s,%s,%s) AS ukupno',(id,od,do)))

@app.get('/api/certifikati')
def certificates(radnik_id:int|None=None,user=Depends(current_user)):
    if user['uloga']=='RADNIK':
        if radnik_id is not None: worker_access(user,radnik_id)
        radnik_id=user['radnik_id']
        if radnik_id is None: raise HTTPException(403,'Racun nije povezan s radnikom')
    return query('SELECT c.*,j.naziv AS jezik,r.ime,r.prezime FROM certifikat c JOIN jezik j ON j.id=c.jezik_id JOIN radnik r ON r.id=c.radnik_id WHERE (%s IS NULL OR c.radnik_id=%s) ORDER BY j.naziv',(radnik_id,radnik_id))

@app.post('/api/certifikati',status_code=201)
def add_certificate(data:Certificate,user=Depends(admin)):
    return execute('INSERT INTO certifikat(radnik_id,jezik_id,govori,pise,cita) VALUES(%s,%s,%s,%s,%s)',(data.radnik_id,data.jezik_id,data.govori,data.pise,data.cita))

@app.put('/api/certifikati/{radnik_id}/{jezik_id}')
def update_certificate(radnik_id:int,jezik_id:int,data:Certificate,user=Depends(admin)):
    if (radnik_id,jezik_id)!=(data.radnik_id,data.jezik_id): raise HTTPException(422,'Kljucevi se ne mogu mijenjati')
    one(query('SELECT radnik_id FROM certifikat WHERE radnik_id=%s AND jezik_id=%s',(radnik_id,jezik_id)))
    return execute('UPDATE certifikat SET govori=%s,pise=%s,cita=%s WHERE radnik_id=%s AND jezik_id=%s',(data.govori,data.pise,data.cita,radnik_id,jezik_id))

@app.delete('/api/certifikati/{radnik_id}/{jezik_id}')
def delete_certificate(radnik_id:int,jezik_id:int,user=Depends(admin)):
    return changed(execute('DELETE FROM certifikat WHERE radnik_id=%s AND jezik_id=%s',(radnik_id,jezik_id)))

@app.get('/api/izvjestaji')
def report(od:date,do:date,radnik_id:int|None=None,odjeljenje_id:int|None=None,user=Depends(admin)):
    if od>do: raise HTTPException(422,'Neispravan period')
    sets=procedure('sp_izvjestaj_isplata',(od,do,radnik_id,odjeljenje_id))
    return {'statistika':sets[0][0],'isplate':sets[1]}

@app.get('/api/anomalije')
def anomalies(user=Depends(admin)):
    return query('SELECT a.*,r.ime,r.prezime FROM anomalija a JOIN radnik r ON r.id=a.radnik_id ORDER BY a.rijesena,a.datum_detekcije DESC')

@app.post('/api/anomalije/provjeri')
def check_anomalies(user=Depends(admin)):
    procedure('sp_provjera_anomalija'); return {'message':'Provjera zavrsena'}

@app.patch('/api/anomalije/{id}/rijesi')
def resolve(id:int,user=Depends(admin)):
    one(query('SELECT id FROM anomalija WHERE id=%s',(id,)))
    return execute('UPDATE anomalija SET rijesena=1 WHERE id=%s',(id,))

@app.get('/api/dashboard')
def dashboard(user=Depends(admin)):
    return one(query('SELECT (SELECT COUNT(*) FROM radnik WHERE aktivan=1) AS aktivni_radnici,(SELECT COUNT(*) FROM odjeljenje) AS odjeljenja,(SELECT COALESCE(SUM(iznos),0) FROM isplata WHERE YEAR(datum_isplate)=YEAR(CURRENT_DATE) AND MONTH(datum_isplate)=MONTH(CURRENT_DATE)) AS isplaceno_mjesec,(SELECT COUNT(*) FROM anomalija WHERE rijesena=0) AS otvorene_anomalije'))
