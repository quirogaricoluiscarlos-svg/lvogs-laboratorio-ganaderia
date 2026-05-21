# 10. Despliegue Piloto

## Objetivo

Preparar LVOGS para un despliegue piloto gratuito del frontend y una publicacion opcional del backend demo.

## Preparacion del build

Instalar dependencias y generar build:

```bash
npm install
npm run build
```

El resultado se genera en `dist/`.

## Preview local

```bash
npm run preview
```

Probar:

- `/login`
- `/aprendiz`
- `/zona/1`
- `/reporte`
- `/instructor`
- `/admin`

## Vercel

Configuracion sugerida:

- Framework: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.
- SPA rewrites: configuradas en `vercel.json`.

Variable opcional:

- `VITE_API_URL`: URL publica del backend demo, por ejemplo `https://lvogs-api.onrender.com/api`.

## Netlify

Configuracion sugerida:

- Build command: `npm run build`.
- Publish directory: `dist`.
- SPA redirects: configurados en `netlify.toml`.

Variable opcional:

- `VITE_API_URL`.

## Render para backend demo

El backend puede publicarse como Web Service Node:

- Root directory: `backend`.
- Build command: `npm install`.
- Start command: `npm start`.
- Variable `PORT`: Render la asigna automaticamente.
- Variable `CORS_ORIGIN`: URL publica del frontend.

## Como probar URL publica

1. Abrir la URL del frontend.
2. Validar `/login`.
3. Ingresar con usuarios demo.
4. Validar dashboards, zonas y reporte.
5. Revisar en DevTools/Application que el manifest y service worker existan.

## Advertencias

- El backend sigue siendo demo y usa datos en memoria.
- `localStorage` sigue siendo la continuidad principal del frontend.
- Si el backend publico no responde, LVOGS opera en modo local.
- No hay PostgreSQL real ni JWT institucional en esta fase.
