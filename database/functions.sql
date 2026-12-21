USE karton_isplate;
DROP FUNCTION IF EXISTS fn_bruto_isplata;
DROP FUNCTION IF EXISTS fn_ukupno_isplaceno;
DELIMITER $$
CREATE FUNCTION fn_bruto_isplata(p_plata DECIMAL(12,2),p_stimulacija DECIMAL(12,2),p_tip VARCHAR(20)) RETURNS DECIMAL(14,2)
DETERMINISTIC NO SQL
BEGIN
 RETURN ROUND((p_plata+p_stimulacija)*IF(p_tip='KONSULTANT',1.10,1.00),2);
END$$
CREATE FUNCTION fn_ukupno_isplaceno(p_radnik INT,p_od DATE,p_do DATE) RETURNS DECIMAL(18,2)
NOT DETERMINISTIC READS SQL DATA
BEGIN
 DECLARE v_iznos DECIMAL(18,2);
 SELECT COALESCE(SUM(iznos),0) INTO v_iznos FROM isplata WHERE radnik_id=p_radnik AND DATE(datum_isplate) BETWEEN p_od AND p_do;
 RETURN v_iznos;
END$$
DELIMITER ;
