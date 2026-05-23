from fastapi import APIRouter

# Routers placeholder — se desarrollan en sprints posteriores

router = APIRouter()

@router.get("/")
def list_usuarios():
    return {"message": "Usuarios — Sprint 9"}
