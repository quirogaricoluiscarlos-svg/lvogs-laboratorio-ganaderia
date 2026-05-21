# LVOGS - Laboratorio Virtual de Operaciones Ganaderas Sostenibles

LVOGS es una plataforma educativa inmersiva para apoyar la formacion tecnica en operaciones ganaderas sostenibles. El aprendiz asume el rol de Gestor de Operaciones Ganaderas Sostenibles, recorre cuatro zonas RAP, registra evidencias, recibe retroalimentacion de Chigui, gana XP e insignias y consolida un Plan Integral exportable.

## Estado actual

Estado: FASE 14 - Publicacion piloto y monitoreo inicial.

Completado:

- Frontend React + Vite.
- Login demo con roles aprendiz, instructor y administrador.
- Zonas RAP 1 a 4 completas.
- Progreso local, XP, insignias y desbloqueo progresivo.
- Motor documental con exportacion PDF y Excel.
- Panel Instructor en modo demo.
- Panel Administrador en modo demo.
- Backend Express demo.
- Sincronizacion hibrida local/servidor con fallback.
- PWA instalable con manifest, service worker y aviso offline.
- Configuracion piloto para Vercel y Netlify.
- Documentacion de publicacion, monitoreo y checklist de despliegue.

Pendiente para fases institucionales:

- Base de datos real.
- Autenticacion JWT o institucional.
- Validacion juridica final de datos.
- xAPI/LTI.
- IA avanzada.

## Comandos frontend

```powershell
npm install
npm run dev
npm run build
npm run preview
```

## Comandos backend demo

```powershell
cd backend
npm install
npm run dev
```

Rutas backend demo principales:

- `GET /api/health`
- `GET /api/users`
- `GET /api/progress`
- `POST /api/progress`
- `POST /api/evidences`

## Usuarios demo

| Rol | Correo | Clave |
|-----|--------|-------|
| Aprendiz | `aprendiz.demo@lvogs.local` | `Aprendiz123` |
| Instructor | `instructor.demo@lvogs.local` | `Instructor123` |
| Administrador | `admin.demo@lvogs.local` | `Admin123` |

## Despliegue piloto

Frontend recomendado:

- Vercel: build `npm run build`, salida `dist`, usar `vercel.json`.
- Netlify: build `npm run build`, publish `dist`, usar `netlify.toml`.

Configuracion de Vercel:

- Framework: Vite.
- Install command: `npm install`.
- Build command: `npm run build`.
- Output directory: `dist`.
- Variable opcional: `VITE_API_URL` si se publica backend demo.

Configuracion de Netlify:

- Build command: `npm run build`.
- Publish directory: `dist`.
- Redirects SPA configurados en `netlify.toml`.
- Variable opcional: `VITE_API_URL`.

Backend demo opcional:

- Render con `backend/`, comando `npm install`, start `npm start`, variable `PORT`.

El frontend funciona en modo local/offline con `localStorage` si el backend no esta disponible.

## Publicacion manual resumida

```powershell
git init
git add .
git commit -m "Publicacion piloto LVOGS"
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Luego importar el repositorio en Vercel o Netlify y validar la URL publica con las rutas principales, manifest, service worker, login por roles y exportaciones.
