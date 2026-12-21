USE karton_isplate;
SHOW TABLES;
SHOW TRIGGERS;
SHOW EVENTS;
SHOW PROCEDURE STATUS WHERE Db='karton_isplate';
SHOW FUNCTION STATUS WHERE Db='karton_isplate';
SELECT fn_bruto_isplata(1800,200,'REDOVAN') AS ocekuje_2000,fn_bruto_isplata(1800,200,'KONSULTANT') AS ocekuje_2200;
SET @r=(SELECT id FROM radnik WHERE sifra='RAD-001');
SELECT fn_ukupno_isplaceno(@r,'2025-01-01',CURRENT_DATE) AS ukupno;
CALL sp_izvjestaj_isplata('2025-01-01',CURRENT_DATE,NULL,NULL);
SELECT * FROM log_isplata;

