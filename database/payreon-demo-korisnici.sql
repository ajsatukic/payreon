-- PAYREON: 8 demonstracijskih korisnickih racuna radnika.
-- Pokrenuti nakon postojeceg seed-a. Samo lokalna testna baza.
-- Koristiti velika slova na pocetku lozinke, prema sljedecoj listi:
-- imran.mehic / Imran12345
-- emina.dzafic / Emina12345
-- samir.bajric / Samir12345
-- irhad.muratovic / Irhad12345
-- mirza.softic / Mirza12345
-- faris.kovacevic / Faris12345
-- amila.hodzic / Amila12345
-- belma.mehic / Belma12345
-- Lozinke su pohranjene kao Argon2id hash, kompatibilan s pwdlib.
SET NAMES utf8mb4;
USE karton_isplate;

INSERT INTO korisnik (korisnicko_ime, lozinka_hash, uloga, radnik_id, aktivan)
SELECT d.korisnicko_ime, d.lozinka_hash, 'RADNIK', r.id, 1
FROM (
    SELECT 'DEMO-R-0001' AS sifra, 'imran.mehic' AS korisnicko_ime,
           '$argon2id$v=19$m=65536,t=3,p=4$9lIWGuKOuge1nnmmkOvPZw$8Yb8HnJVDTQfHv+uUtJasvZpxGxTvfxfqgwSsIFFJvs' AS lozinka_hash
    UNION ALL
    SELECT 'DEMO-R-0029', 'emina.dzafic',
           '$argon2id$v=19$m=65536,t=3,p=4$vL76P3hf6WpD+6xBtM1Y6Q$V7Y1Cazos6oPIVNQMlKSkUBwiz1oQrUw2HA9cxGezEw'
    UNION ALL
    SELECT 'DEMO-R-0041', 'samir.bajric',
           '$argon2id$v=19$m=65536,t=3,p=4$3IW52K+Sj/CrBSWfh0dd8Q$3+rNltoDkwH8IFWpgoaFyQlHUog1vvgi09xqWPRRumU'
    UNION ALL
    SELECT 'DEMO-R-0065', 'irhad.muratovic',
           '$argon2id$v=19$m=65536,t=3,p=4$yAwSm4iD+sKEiUvQXY7MVA$ublSaACVqJb7xMO41K8Yae9bAzxhTV6pBuKo8Zsj6uw'
    UNION ALL
    SELECT 'DEMO-R-0077', 'mirza.softic',
           '$argon2id$v=19$m=65536,t=3,p=4$S+Eo2xJR5Ln9iI8aasNpsQ$1xxp8yQpNmnSuFDliIX+ikpm+lNM/dJVJdpym0r2aB4'
    UNION ALL
    SELECT 'DEMO-R-0087', 'faris.kovacevic',
           '$argon2id$v=19$m=65536,t=3,p=4$p4NVhQoT+UaiVho4/BW+9w$bXTg44opujmO5/3WmX6QlZTWxPepZxkPcgO9Y+Zpq6c'
    UNION ALL
    SELECT 'DEMO-R-0103', 'amila.hodzic',
           '$argon2id$v=19$m=65536,t=3,p=4$Eedx4E/TlKjD1nq8ETotZw$KJRyYr2nNB9FPaW/v98u37GVlhsK39DbVlBdoXuo880'
    UNION ALL
    SELECT 'DEMO-R-0121', 'belma.mehic',
           '$argon2id$v=19$m=65536,t=3,p=4$p6aMLuo07XlRnc/k+Nqwvw$vC0YBUh6xtkXwv74aXAXy9fHnaAeseQrZ4rLDwtvhf8'
) AS d
JOIN radnik AS r ON r.sifra = d.sifra
LEFT JOIN korisnik AS k_radnik ON k_radnik.radnik_id = r.id
LEFT JOIN korisnik AS k_ime ON k_ime.korisnicko_ime = d.korisnicko_ime
WHERE r.aktivan = 1
  AND k_radnik.id IS NULL
  AND k_ime.id IS NULL;

SELECT ROW_COUNT() AS broj_dodanih_racuna;

-- Provjera povezanih racuna; postojece racune ne mijenjamo.
SELECT r.sifra, r.ime, r.prezime, k.korisnicko_ime, k.uloga, k.aktivan
FROM radnik AS r
JOIN korisnik AS k ON k.radnik_id = r.id
WHERE r.sifra IN ('DEMO-R-0001', 'DEMO-R-0029', 'DEMO-R-0041', 'DEMO-R-0065', 'DEMO-R-0077', 'DEMO-R-0087', 'DEMO-R-0103', 'DEMO-R-0121')
ORDER BY r.sifra;
