USE karton_isplate;
DROP TRIGGER IF EXISTS trg_isplata_before_insert;
DROP TRIGGER IF EXISTS trg_isplata_before_update;
DROP TRIGGER IF EXISTS trg_isplata_after_insert;
DROP TRIGGER IF EXISTS trg_radnik_before_update;
DELIMITER $$
CREATE TRIGGER trg_isplata_before_insert BEFORE INSERT ON isplata FOR EACH ROW
BEGIN
 IF NEW.iznos<=0 OR DATE(NEW.datum_isplate)<(SELECT datum_zaposlenja FROM radnik WHERE id=NEW.radnik_id) THEN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Neispravan iznos ili datum isplate'; END IF;
END$$
CREATE TRIGGER trg_isplata_before_update BEFORE UPDATE ON isplata FOR EACH ROW
BEGIN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Evidentirana isplata se ne mijenja';
END$$
CREATE TRIGGER trg_isplata_after_insert AFTER INSERT ON isplata FOR EACH ROW
BEGIN
 INSERT INTO log_isplata(isplata_id,operacija,iznos) VALUES(NEW.id,'INSERT',NEW.iznos);
END$$
CREATE TRIGGER trg_radnik_before_update BEFORE UPDATE ON radnik FOR EACH ROW
BEGIN
 DECLARE v_id INT; DECLARE v_n INT DEFAULT 0;
 IF EXISTS(SELECT 1 FROM isplata WHERE radnik_id=OLD.id AND DATE(datum_isplate)<NEW.datum_zaposlenja) THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Datum zaposlenja narusava historiju isplata'; END IF;
 SET v_id=NEW.rukovodilac_id;
 WHILE v_id IS NOT NULL DO
 IF v_id=OLD.id OR v_n>1000 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Kruzna hijerarhija'; END IF;
 SET v_id=(SELECT rukovodilac_id FROM radnik WHERE id=v_id); SET v_n=v_n+1;
 END WHILE;
END$$
DELIMITER ;
