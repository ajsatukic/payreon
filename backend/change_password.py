from getpass import getpass
from app.db import query, execute
from app.auth import passwords

username = input("Korisničko ime: ").strip()

users = query(
    "SELECT id FROM korisnik WHERE korisnicko_ime = %s",
    (username,)
)

if not users:
    raise SystemExit("Korisnik ne postoji.")

password = getpass("Nova lozinka: ")
confirmation = getpass("Ponovite lozinku: ")

if password != confirmation:
    raise SystemExit("Lozinke se ne podudaraju.")

if not 16 <= len(password) <= 128:
    raise SystemExit("Lozinka mora imati 16–128 znakova.")

password_hash = passwords.hash(password)

execute(
    "UPDATE korisnik SET lozinka_hash = %s WHERE id = %s",
    (password_hash, users[0]["id"])
)

print("Lozinka je uspješno promijenjena.")