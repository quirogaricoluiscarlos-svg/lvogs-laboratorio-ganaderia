from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from jose import JWTError, jwt
from passlib.context import CryptContext
from datetime import datetime, timedelta
from pydantic import BaseModel, EmailStr

from src.config.database import get_db
from src.config.settings import get_settings
from src.models.models import Usuario

router   = APIRouter()
settings = get_settings()
pwd_ctx  = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2   = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# ---- Schemas ----
class UsuarioOut(BaseModel):
    id: str
    nombres: str
    apellidos: str
    email: str
    documento: str
    rol: str
    codigo_ficha: str | None

    class Config:
        from_attributes = True

class RegisterIn(BaseModel):
    nombres: str
    apellidos: str
    email: EmailStr
    documento: str
    password: str
    codigo_ficha: str
    rol: str = "aprendiz"

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    usuario: UsuarioOut

# ---- Helpers ----
def hash_password(p: str) -> str:
    return pwd_ctx.hash(p)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_ctx.verify(plain, hashed)

def create_token(data: dict) -> str:
    payload = data.copy()
    payload["exp"] = datetime.utcnow() + timedelta(minutes=settings.access_token_expire_minutes)
    return jwt.encode(payload, settings.secret_key, algorithm=settings.algorithm)

def get_current_user(token: str = Depends(oauth2), db: Session = Depends(get_db)) -> Usuario:
    creds_exc = HTTPException(status_code=401, detail="No autenticado")
    try:
        payload = jwt.decode(token, settings.secret_key, algorithms=[settings.algorithm])
        user_id: str = payload.get("sub")
        if not user_id:
            raise creds_exc
    except JWTError:
        raise creds_exc

    user = db.query(Usuario).filter(Usuario.id == user_id).first()
    if not user or not user.activo:
        raise creds_exc
    return user

# ---- Endpoints ----
@router.post("/register", response_model=UsuarioOut, status_code=201)
def register(data: RegisterIn, db: Session = Depends(get_db)):
    if db.query(Usuario).filter(Usuario.email == data.email.lower()).first():
        raise HTTPException(400, "El correo ya está registrado")
    if db.query(Usuario).filter(Usuario.documento == data.documento).first():
        raise HTTPException(400, "El documento ya está registrado")

    user = Usuario(
        nombres      = data.nombres.strip(),
        apellidos    = data.apellidos.strip(),
        email        = data.email.lower(),
        documento    = data.documento,
        hashed_pass  = hash_password(data.password),
        rol          = data.rol,
        codigo_ficha = data.codigo_ficha,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@router.post("/login", response_model=TokenOut)
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(Usuario).filter(Usuario.email == form.username.lower()).first()
    if not user or not verify_password(form.password, user.hashed_pass):
        raise HTTPException(401, "Credenciales incorrectas")
    if not user.activo:
        raise HTTPException(403, "Cuenta desactivada")

    token = create_token({"sub": user.id, "rol": user.rol})
    return {"access_token": token, "usuario": user}

@router.get("/me", response_model=UsuarioOut)
def me(current: Usuario = Depends(get_current_user)):
    return current
