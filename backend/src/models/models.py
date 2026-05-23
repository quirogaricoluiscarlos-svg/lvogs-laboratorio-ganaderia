from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, JSON, ForeignKey, Enum as SAEnum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from src.config.database import Base
import enum, uuid

def gen_id():
    return str(uuid.uuid4())

class Rol(str, enum.Enum):
    aprendiz   = "aprendiz"
    instructor = "instructor"
    admin      = "admin"

class ZonaId(str, enum.Enum):
    zona1 = "zona1"
    zona2 = "zona2"
    zona3 = "zona3"
    zona4 = "zona4"

# ---- USUARIO ----
class Usuario(Base):
    __tablename__ = "usuarios"

    id          = Column(String, primary_key=True, default=gen_id)
    nombres     = Column(String(100), nullable=False)
    apellidos   = Column(String(100), nullable=False)
    email       = Column(String(200), unique=True, nullable=False, index=True)
    documento   = Column(String(20),  unique=True, nullable=False)
    hashed_pass = Column(String(200), nullable=False)
    rol         = Column(SAEnum(Rol), nullable=False, default=Rol.aprendiz)
    codigo_ficha= Column(String(20),  nullable=True)
    activo      = Column(Boolean, default=True)
    creado_en   = Column(DateTime(timezone=True), server_default=func.now())
    actualizado = Column(DateTime(timezone=True), onupdate=func.now())

    progreso    = relationship("Progreso", back_populates="usuario", uselist=False)
    evidencias  = relationship("Evidencia", back_populates="usuario")

# ---- FICHA ----
class Ficha(Base):
    __tablename__ = "fichas"

    codigo       = Column(String(20), primary_key=True)
    nombre       = Column(String(200), nullable=False)
    programa     = Column(String(200), default="Tecnología en Gestión de Empresas Agropecuarias")
    instructor_id= Column(String, ForeignKey("usuarios.id"))
    fecha_inicio = Column(String(10))
    fecha_fin    = Column(String(10))
    activa       = Column(Boolean, default=True)
    creada_en    = Column(DateTime(timezone=True), server_default=func.now())

# ---- PROGRESO ----
class Progreso(Base):
    __tablename__ = "progresos"

    id          = Column(String, primary_key=True, default=gen_id)
    usuario_id  = Column(String, ForeignKey("usuarios.id"), unique=True)
    xp_total    = Column(Integer, default=0)
    nivel       = Column(String(20), default="aprendiz")
    insignias   = Column(JSON, default=list)
    zonas       = Column(JSON, default=dict)   # estado de cada zona
    bitacora    = Column(JSON, default=list)   # decisiones tomadas
    plan_integral = Column(JSON, default=dict)
    actualizado = Column(DateTime(timezone=True), onupdate=func.now())

    usuario     = relationship("Usuario", back_populates="progreso")

# ---- EVIDENCIA ----
class Evidencia(Base):
    __tablename__ = "evidencias"

    id          = Column(String, primary_key=True, default=gen_id)
    usuario_id  = Column(String, ForeignKey("usuarios.id"), nullable=False)
    zona_id     = Column(SAEnum(ZonaId), nullable=False)
    tipo        = Column(String(30), nullable=False)
    datos       = Column(JSON, default=dict)
    archivo_url = Column(String(500), nullable=True)
    calificacion= Column(JSON, nullable=True)
    creada_en   = Column(DateTime(timezone=True), server_default=func.now())

    usuario     = relationship("Usuario", back_populates="evidencias")
