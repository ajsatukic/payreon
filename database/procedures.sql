USE karton_isplate;
DROP PROCEDURE IF EXISTS sp_dodaj_radnika;
DROP PROCEDURE IF EXISTS sp_evidentiraj_isplatu;
DROP PROCEDURE IF EXISTS sp_izvjestaj_isplata;
DROP PROCEDURE IF EXISTS sp_generisi_mjesecne_isplate;
DROP PROCEDURE IF EXISTS sp_provjera_anomalija;
DELIMITER $$
CREATE PROCEDURE sp_dodaj_radnika(IN p_jmbg CHAR(13),IN p_sifra VARCHAR(20),IN p_ime VARCHAR(50),IN p_prezime VARCHAR(50),IN p_datum DATE,IN p_plata DECIMAL(12,2),IN p_stimulacija DECIMAL(12,2),IN p_pol CHAR(1),IN p_tip VARCHAR(20),IN p_odjeljenje INT,IN p_mjesto INT,IN p_rukovodilac INT)
BEGIN
 INSERT INTO radnik(jmbg,sifra,ime,prezime,datum_zaposlenja,plata,stimulacija,pol,tip_zaposlenja,odjeljenje_id,radno_mjesto_id,rukovodilac_id) VALUES(p_jmbg,p_sifra,p_ime,p_prezime,p_datum,p_plata,p_stimulacija,p_pol,p_tip,p_odjeljenje,p_mjesto,p_rukovodilac);
END$$
CREATE PROCEDURE sp_evidentiraj_isplatu(IN p_radnik INT,IN p_datum DATETIME,IN p_iznos DECIMAL(12,2),IN p_nacin VARCHAR(20),IN p_period DATE)
BEGIN
 DECLARE v_id INT DEFAULT NULL; DECLARE v_broj INT;
 DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;
 START TRANSACTION;
 SELECT id INTO v_id FROM radnik WHERE id=p_radnik FOR UPDATE;
 IF v_id IS NULL THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Radnik ne postoji'; END IF;
 IF p_nacin='AUTOMATSKA' AND EXISTS(SELECT 1 FROM isplata WHERE radnik_id=p_radnik AND obracunski_period=p_period) THEN
 COMMIT;
 ELSE
 SELECT COALESCE(MAX(redni_broj),0)+1 INTO v_broj FROM isplata WHERE radnik_id=p_radnik;
 INSERT INTO isplata(radnik_id,redni_broj,datum_isplate,iznos,nacin_isplate,obracunski_period) VALUES(p_radnik,v_broj,p_datum,p_iznos,p_nacin,p_period);
 COMMIT;
 END IF;
END$$
CREATE PROCEDURE sp_izvjestaj_isplata(IN p_od DATE,IN p_do DATE,IN p_radnik INT,IN p_odjeljenje INT)
BEGIN
 IF p_od IS NULL OR p_do IS NULL OR p_od>p_do THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Neispravan period'; END IF;
 DROP TEMPORARY TABLE IF EXISTS tmp_izvjestaj;
 CREATE TEMPORARY TABLE tmp_izvjestaj AS SELECT i.*,r.ime,r.prezime,r.odjeljenje_id FROM isplata i JOIN radnik r ON r.id=i.radnik_id WHERE DATE(i.datum_isplate) BETWEEN p_od AND p_do AND (p_radnik IS NULL OR r.id=p_radnik) AND (p_odjeljenje IS NULL OR r.odjeljenje_id=p_odjeljenje);
 SELECT COUNT(*) AS broj_isplata,COALESCE(SUM(iznos),0) AS ukupno,COALESCE(AVG(iznos),0) AS prosjek,COALESCE(MAX(iznos),0) AS maksimum FROM tmp_izvjestaj;
 SELECT * FROM tmp_izvjestaj ORDER BY datum_isplate,id;
 DROP TEMPORARY TABLE tmp_izvjestaj;
END$$
CREATE PROCEDURE sp_generisi_mjesecne_isplate(IN p_period DATE)
BEGIN
 DECLARE gotovo BOOLEAN DEFAULT FALSE; DECLARE v_id INT; DECLARE v_iznos DECIMAL(14,2);
 DECLARE cur CURSOR FOR SELECT id,fn_bruto_isplata(plata,stimulacija,tip_zaposlenja) FROM radnik WHERE aktivan=1 AND datum_zaposlenja<=LAST_DAY(p_period);
 DECLARE CONTINUE HANDLER FOR NOT FOUND SET gotovo=TRUE;
 IF p_period IS NULL OR DAY(p_period)<>1 OR LAST_DAY(p_period)>=CURRENT_DATE THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Ocekuje se zavrseni obracunski mjesec'; END IF;
 OPEN cur;
 petlja: LOOP
 FETCH cur INTO v_id,v_iznos;
 IF gotovo THEN LEAVE petlja; END IF;
 IF v_iznos>0 THEN CALL sp_evidentiraj_isplatu(v_id,NOW(),v_iznos,'AUTOMATSKA',p_period); END IF;
 END LOOP;
 CLOSE cur;
END$$
CREATE PROCEDURE sp_provjera_anomalija()
BEGIN
 INSERT INTO anomalija(radnik_id,isplata_id,tip,opis,ozbiljnost)
 SELECT r.id,i.id,'EKSTREMNA_ISPLATA','Iznos veci od tri trenutna obracuna','VISOKA' FROM isplata i JOIN radnik r ON r.id=i.radnik_id WHERE i.iznos>3*fn_bruto_isplata(r.plata,r.stimulacija,r.tip_zaposlenja) AND NOT EXISTS(SELECT 1 FROM anomalija a WHERE a.isplata_id=i.id AND a.tip='EKSTREMNA_ISPLATA');
 INSERT INTO anomalija(radnik_id,tip,opis,ozbiljnost)
 SELECT r.id,'NULTA_PLATA','Aktivan radnik ima nultu platu','SREDNJA' FROM radnik r WHERE r.aktivan=1 AND r.plata=0 AND NOT EXISTS(SELECT 1 FROM anomalija a WHERE a.radnik_id=r.id AND a.tip='NULTA_PLATA' AND a.rijesena=0);
 INSERT INTO anomalija(radnik_id,tip,opis,ozbiljnost)
 SELECT r.id,'NEDOSTAJE_ISPLATA',CONCAT('Nedostaje automatska isplata za ',DATE_FORMAT(CURRENT_DATE-INTERVAL 1 MONTH,'%Y-%m')),'VISOKA' FROM radnik r WHERE r.aktivan=1 AND r.datum_zaposlenja<=LAST_DAY(CURRENT_DATE-INTERVAL 1 MONTH) AND (DAY(CURRENT_DATE)>1 OR CURRENT_TIME>='08:00:00') AND NOT EXISTS(SELECT 1 FROM isplata i WHERE i.radnik_id=r.id AND i.obracunski_period=CAST(DATE_FORMAT(CURRENT_DATE-INTERVAL 1 MONTH,'%Y-%m-01') AS DATE)) AND NOT EXISTS(SELECT 1 FROM anomalija a WHERE a.radnik_id=r.id AND a.tip='NEDOSTAJE_ISPLATA' AND a.opis=CONCAT('Nedostaje automatska isplata za ',DATE_FORMAT(CURRENT_DATE-INTERVAL 1 MONTH,'%Y-%m')));
END$$
DELIMITER ;
