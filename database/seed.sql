USE karton_isplate;
INSERT INTO odjeljenje(sifra,naziv) VALUES ('ODJ-001','Informacione tehnologije'),('ODJ-002','Finansije'),('ODJ-003','Prodaja'),('ODJ-004','Ljudski resursi'),('ODJ-005','Uprava') ON DUPLICATE KEY UPDATE id=id;
INSERT INTO radno_mjesto(sifra,naziv) VALUES ('RM-001','Programer'),('RM-002','Menadžer'),('RM-003','Računovođa'),('RM-004','Komercijalista'),('RM-005','Konsultant'),('RM-006','Direktor'),('RM-007','Administrator') ON DUPLICATE KEY UPDATE id=id;
INSERT INTO jezik(sifra,naziv) VALUES ('J-001','Engleski'),('J-002','Njemački'),('J-003','Francuski'),('J-004','Italijanski'),('J-005','Španski') ON DUPLICATE KEY UPDATE id=id;
-- Sljedeci demonstracijski radnik ima izmisljeni JMBG. Izvrsiti samo jednom.
SET @odj=(SELECT id FROM odjeljenje WHERE sifra='ODJ-001');
SET @rm=(SELECT id FROM radno_mjesto WHERE sifra='RM-001');
CALL sp_dodaj_radnika('0000000000001','RAD-001','Demo','Radnik','2025-01-01',1800,200,'M','REDOVAN',@odj,@rm,NULL);
SET @r=(SELECT id FROM radnik WHERE sifra='RAD-001');
INSERT INTO certifikat(radnik_id,jezik_id,govori,pise,cita) SELECT @r,id,1,1,1 FROM jezik WHERE sifra='J-001';
CALL sp_evidentiraj_isplatu(@r,NOW(),2000,'RUCNA',NULL);
-- Korisnicki racuni se kreiraju kasnije uz sigurno hashiranje lozinke.
