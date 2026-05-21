# LVOGS Backend

API demo para preparar la persistencia real futura del Laboratorio Virtual de Operaciones Ganaderas Sostenibles.

## Proposito

Esta fase crea una base Node.js + Express para exponer usuarios, fichas, progreso, evidencias, decisiones, insignias, reportes y logs. El frontend sigue usando `localStorage`; esta API no reemplaza todavia la autenticacion demo ni conecta PostgreSQL real.

## Instalacion

```bash
cd backend
npm install
```

## Comandos

```bash
npm run dev
npm start
```

## Variables de entorno

Crear `.env` a partir de `.env.example`.

- `PORT`: puerto del servidor. Por defecto `4000`.
- `CORS_ORIGIN`: origen permitido para el frontend. Por defecto `http://localhost:5173`.
- `NODE_ENV`: entorno de ejecucion.

## Rutas disponibles

- `GET /api/health`
- `GET /api/users`
- `GET /api/fichas`
- `GET /api/progress`
- `POST /api/progress`
- `GET /api/evidences`
- `POST /api/evidences`
- `GET /api/decisions`
- `POST /api/decisions`
- `GET /api/badges`
- `POST /api/badges`
- `GET /api/reports`
- `POST /api/reports`
- `GET /api/logs`

## Estado actual

- Datos demo en memoria desde `backend/database/demo.data.js`.
- Modelos documentales iniciales en `backend/models`.
- Controladores y rutas solo lectura.
- PostgreSQL documentado en `database/schema.sql` y `database/seed.sql`.
- Sin JWT, sin hash real de claves y sin conexion a base de datos productiva.
