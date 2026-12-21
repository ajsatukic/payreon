from getpass import getpass
from app.db import execute
from app.auth import passwords

if __name__ == '__main__':
    name=input('Korisnicko ime administratora: ').strip()
    password=getpass('Lozinka (najmanje 10 znakova): ')
    if not name or len(name)>50 or not 10<=len(password)<=128:
        raise SystemExit('Neispravna duzina korisnickog imena ili lozinke')
    if password!=getpass('Ponovite lozinku: '): raise SystemExit('Lozinke se ne podudaraju')
    execute('INSERT INTO korisnik(korisnicko_ime,lozinka_hash,uloga) VALUES(%s,%s,\'ADMIN\')',(name,passwords.hash(password)))
    print('Administrator kreiran.')
