from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.config.settings import get_settings
from src.config.database import Base, engine
from src.routes import auth, usuarios, progreso, evidencias, fichas

settings = get_settings()

# Crear tablas si no existen
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="LVOGS API",
    description="Backend del Laboratorio Virtual de Operaciones Ganaderas Sostenibles — SENA",
    version="1.0.0",
    docs_url="/api/docs" if settings.debug else None,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth.router,       prefix="/api/auth",       tags=["Autenticación"])
app.include_router(usuarios.router,   prefix="/api/usuarios",   tags=["Usuarios"])
app.include_router(progreso.router,   prefix="/api/progreso",   tags=["Progreso"])
app.include_router(evidencias.router, prefix="/api/evidencias", tags=["Evidencias"])
app.include_router(fichas.router,     prefix="/api/fichas",     tags=["Fichas"])

@app.get("/api/health")
def health():
    return {"status": "ok", "app": "LVOGS API v1.0"}
