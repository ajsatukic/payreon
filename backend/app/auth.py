from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from .db import query, settings

passwords = PasswordHash.recommended()
bearer = HTTPBearer(auto_error=False)

def token(user):
    return jwt.encode({'sub':str(user['id']), 'exp':datetime.now(timezone.utc)+timedelta(hours=2)},settings.jwt_secret,algorithm='HS256')

def current_user(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)):
    try:
        if credentials is None: raise ValueError()
        payload=jwt.decode(credentials.credentials,settings.jwt_secret,algorithms=['HS256'],options={'require':['sub','exp']})
        uid=int(payload['sub'])
    except (jwt.InvalidTokenError,ValueError,TypeError):
        raise HTTPException(401,'Neispravan ili istekao token',headers={'WWW-Authenticate':'Bearer'})
    rows=query('SELECT id,korisnicko_ime,uloga,radnik_id,aktivan FROM korisnik WHERE id=%s AND aktivan=1',(uid,))
    if not rows: raise HTTPException(401,'Racun nije aktivan')
    return rows[0]

def admin(user=Depends(current_user)):
    if user['uloga']!='ADMIN': raise HTTPException(403,'Potreban ADMIN pristup')
    return user

def worker_access(user, worker_id):
    if user['uloga']!='ADMIN' and user['radnik_id']!=worker_id:
        raise HTTPException(403,'Pristup tudjim podacima nije dozvoljen')
