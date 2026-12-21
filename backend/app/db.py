from contextlib import contextmanager
import mysql.connector
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    db_host: str = '127.0.0.1'
    db_port: int = 3306
    db_user: str
    db_password: str
    db_name: str = 'karton_isplate'
    jwt_secret: str
    cors_origin: str = 'http://localhost:5173'
    model_config = SettingsConfigDict(env_file='.env', extra='ignore')

settings = Settings()
if len(settings.jwt_secret) < 32 or settings.jwt_secret.startswith('replace_'):
    raise RuntimeError('Postavite vlastiti JWT_SECRET (najmanje 32 znaka).')

@contextmanager
def connection():
    conn = mysql.connector.connect(host=settings.db_host, port=settings.db_port, user=settings.db_user, password=settings.db_password, database=settings.db_name)
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

def query(sql, params=()):
    with connection() as conn:
        with conn.cursor(dictionary=True) as cur:
            cur.execute(sql, params)
            return cur.fetchall()

def execute(sql, params=()):
    with connection() as conn:
        with conn.cursor() as cur:
            cur.execute(sql, params)
            return {'id': cur.lastrowid, 'affected': cur.rowcount}

def procedure(name, params=()):
    with connection() as conn:
        with conn.cursor(dictionary=True) as cur:
            cur.callproc(name, params)
            return [result.fetchall() for result in cur.stored_results()]
