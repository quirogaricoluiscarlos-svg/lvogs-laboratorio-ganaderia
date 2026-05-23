# LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
## Plataforma de Experiencia Formativa Inmersiva (PEFI) v2.0

**SENA — Centro Agroindustrial del Meta**  
**Competencia:** 220601070 — Planeación de la Producción en la Empresa Ganadera Sostenible  
**Horas:** 240 h | **Créditos:** 5

---

## Estructura del proyecto

```
F:\LABORATIRO VIRTUAL GANADERIA 2.0\
│
├── frontend/                   # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── aprendiz/       # Zonas 1-4, Chigui, gamificación
│   │   │   ├── instructor/     # Panel instructor, rúbricas, reportes
│   │   │   ├── admin/          # Panel administrador
│   │   │   └── shared/         # Componentes reutilizables
│   │   ├── pages/
│   │   │   ├── zona1/          # RAP 1 — Diagnóstico
│   │   │   ├── zona2/          # RAP 2 — Planeación
│   │   │   ├── zona3/          # RAP 3 — Analítica
│   │   │   └── zona4/          # RAP 4 — Mejoramiento
│   │   ├── hooks/              # Custom React hooks
│   │   ├── context/            # Estado global (progreso, usuario, XP)
│   │   └── utils/              # Motor documental, exportación PDF/Word
│   └── public/
│
├── backend/                    # FastAPI (Python)
│   └── src/
│       ├── routes/
│       ├── controllers/
│       ├── models/             # SQLAlchemy + PostgreSQL
│       └── middleware/         # Auth JWT, roles
│
├── media/                      # TODOS LOS MEDIOS VAN AQUÍ
│   ├── videos/                 # .mp4 — nombre exacto = código lo carga solo
│   ├── animaciones/            # .mp4 / .webm
│   ├── recorridos360/          # .jpg panorámico
│   └── placeholders/           # Imagen "en producción" mientras grabas
│
├── docs/
│   ├── guiones/
│   ├── storyboards/
│   ├── rubricas/
│   └── protocolos/
│
├── database/                   # Scripts SQL, migraciones Alembic
├── scripts/                    # setup_windows.bat, seed, deploy
│
├── CHECKLIST_DESARROLLO.html   # Abrir en navegador — tracker interactivo
├── INVENTARIO_MEDIOS.md        # Lista de todos los medios con nombre exacto
└── README.md                   # Este archivo
```

---

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Estilos | Tailwind CSS |
| Mapas | Leaflet.js |
| Gráficos | Recharts |
| PDF export | jsPDF + html2canvas |
| Word export | html-docx-js |
| Excel export | SheetJS |
| Backend | FastAPI (Python 3.11+) |
| Base de datos | PostgreSQL |
| Auth | JWT + bcrypt |
| Offline | PWA + IndexedDB (Dexie.js) |
| Trazabilidad LMS | xAPI (TinCan) |

---

## Inicio rápido

```bash
# 1. Clonar / abrir en VSCode
code "F:\LABORATIRO VIRTUAL GANADERIA 2.0"

# 2. Frontend
cd frontend
npm install
npm run dev        # http://localhost:5173

# 3. Backend
cd backend
pip install -r requirements.txt
uvicorn src.main:app --reload   # http://localhost:8000

# 4. PostgreSQL
# Crear BD: lvogs_db  usuario: lvogs_admin
```

---

## Convención de nombres de medios

```
{zona}_{rap}_{momento}_{tipo}_{numero}.{ext}

zona1_rap1_m3_video_01.mp4
zona2_rap2_m2_anim_01.mp4
zona1_rap1_m1_360_01.jpg
```

Ver **INVENTARIO_MEDIOS.md** para el listado completo con guiones.

---

## Seguimiento del proyecto

Abre **CHECKLIST_DESARROLLO.html** en cualquier navegador para ver y marcar el avance de todas las tareas organizadas por fase y sprint.
