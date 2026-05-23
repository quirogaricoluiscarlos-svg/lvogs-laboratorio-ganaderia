"""
Script de seed — crea usuarios de demo para desarrollo.
Ejecutar: python seed_demo.py
Desde la carpeta /backend
"""
import sys, os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src.config.database import SessionLocal, Base, engine
from src.models.models import Usuario
from passlib.context import CryptContext

Base.metadata.create_all(bind=engine)
pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")
db  = SessionLocal()

DEMO_USERS = [
    {
        "nombres": "Carlos",   "apellidos": "Pérez",
        "email": "aprendiz@demo.co",   "documento": "10000001",
        "hashed_pass": pwd.hash("demo1234"), "rol": "aprendiz",
        "codigo_ficha": "2345678"
    },
    {
        "nombres": "María",    "apellidos": "González",
        "email": "instructor@demo.co", "documento": "10000002",
        "hashed_pass": pwd.hash("demo1234"), "rol": "instructor",
        "codigo_ficha": None
    },
    {
        "nombres": "Admin",    "apellidos": "LVOGS",
        "email": "admin@demo.co",      "documento": "10000003",
        "hashed_pass": pwd.hash("demo1234"), "rol": "admin",
        "codigo_ficha": None
    },
]

for u in DEMO_USERS:
    exists = db.query(Usuario).filter(Usuario.email == u["email"]).first()
    if not exists:
        db.add(Usuario(**u))
        print(f"[OK] Creado: {u['email']} ({u['rol']})")
    else:
        print(f"[--] Ya existe: {u['email']}")

db.commit()
db.close()
print("\nSeed completado. Contraseña de todos: demo1234")
