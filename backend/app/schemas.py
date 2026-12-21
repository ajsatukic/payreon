from datetime import date, datetime
from decimal import Decimal
from typing import Literal
from pydantic import BaseModel, Field, model_validator

class Login(BaseModel):
    korisnicko_ime: str
    lozinka: str

class Account(BaseModel):
    korisnicko_ime: str = Field(min_length=1,max_length=50)
    lozinka: str = Field(min_length=10,max_length=128)
    uloga: Literal['ADMIN','RADNIK']
    radnik_id: int | None = None
    @model_validator(mode='after')
    def check_worker(self):
        if self.uloga == 'RADNIK' and self.radnik_id is None:
            raise ValueError('Radnik je obavezan')
        return self

class Catalog(BaseModel):
    sifra: str = Field(min_length=1,max_length=20)
    naziv: str = Field(min_length=1,max_length=100)

class Worker(BaseModel):
    jmbg: str = Field(pattern=r'^[0-9]{13}$')
    sifra: str = Field(min_length=1,max_length=20)
    ime: str = Field(min_length=1,max_length=50)
    prezime: str = Field(min_length=1,max_length=50)
    datum_zaposlenja: date
    plata: Decimal = Field(ge=0,max_digits=12,decimal_places=2)
    stimulacija: Decimal = Field(default=0,ge=0,max_digits=12,decimal_places=2)
    pol: Literal['M','Z']
    tip_zaposlenja: Literal['REDOVAN','KONSULTANT']
    odjeljenje_id: int = Field(gt=0)
    radno_mjesto_id: int = Field(gt=0)
    rukovodilac_id: int | None = None

class WorkerUpdate(Worker):
    aktivan: bool = True

class Payment(BaseModel):
    radnik_id: int = Field(gt=0)
    datum_isplate: datetime
    iznos: Decimal = Field(gt=0,max_digits=12,decimal_places=2)

class Certificate(BaseModel):
    radnik_id: int = Field(gt=0)
    jezik_id: int = Field(gt=0)
    govori: bool = False
    pise: bool = False
    cita: bool = False
    @model_validator(mode='after')
    def skills(self):
        if not any((self.govori,self.pise,self.cita)):
            raise ValueError('Odaberite najmanje jednu vjestinu')
        return self
