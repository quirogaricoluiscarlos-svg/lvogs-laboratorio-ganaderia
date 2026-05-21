# 19. Publicacion Piloto

## Objetivo

Dejar LVOGS listo para publicarse como piloto academico en un servidor gratuito, priorizando Vercel para el frontend y dejando Netlify como alternativa. El backend demo puede publicarse despues en Render, pero el frontend no depende de el para operar.

## Requisitos previos

- Node.js instalado.
- Dependencias instaladas con `npm install`.
- Build local aprobado con `npm run build`.
- Preview local aprobado con `npm run preview`.
- Cuenta de GitHub.
- Cuenta de Vercel o Netlify.
- No incluir datos personales reales en esta version.

## Configuracion revisada

| Archivo | Estado | Uso |
|---------|--------|-----|
| `package.json` | Aprobado | Scripts `dev`, `build` y `preview`. |
| `vite.config.js` | Aprobado | `base: "/"` y build sin sourcemap. |
| `vercel.json` | Aprobado | Rewrite SPA hacia `index.html`. |
| `netlify.toml` | Aprobado | Build y redirects SPA. |
| `public/manifest.webmanifest` | Aprobado | Manifest PWA de LVOGS. |
| `public/service-worker.js` | Aprobado | Service worker publicado en la raiz del sitio. |
| `.gitignore` | Aprobado | Evita subir dependencias, build y variables locales. |

## Comandos locales

```powershell
npm install
npm run dev
npm run build
npm run preview
```

El build de produccion se genera en:

```txt
dist/
```

## Crear repositorio Git local

Desde la raiz del proyecto:

```powershell
git init
git add .
git commit -m "Preparar piloto LVOGS"
```

Si Git solicita identidad:

```powershell
git config user.name "Nombre Apellido"
git config user.email "correo@example.com"
```

## Subir a GitHub

1. Crear un repositorio vacio en GitHub.
2. Copiar la URL HTTPS del repositorio.
3. Ejecutar:

```powershell
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

No subir `node_modules/`, `dist/`, `.env` ni archivos con credenciales.

## Publicar en Vercel

1. Entrar a Vercel.
2. Seleccionar `Add New Project`.
3. Importar el repositorio de GitHub.
4. Configurar:

| Campo | Valor |
|-------|-------|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

5. Variables opcionales:

| Variable | Uso |
|----------|-----|
| `VITE_API_URL` | URL publica del backend demo, por ejemplo `https://lvogs-api.onrender.com/api`. |

6. Publicar.
7. Abrir la URL generada.

## Explicacion de `vercel.json`

`vercel.json` redirige todas las rutas internas hacia `index.html`. Esto evita errores 404 al abrir directamente rutas SPA como:

- `/login`
- `/aprendiz`
- `/instructor`
- `/admin`
- `/zona/1`
- `/reporte`

## Publicar en Netlify como alternativa

1. Entrar a Netlify.
2. Crear un nuevo sitio desde Git.
3. Seleccionar el repositorio.
4. Configurar:

| Campo | Valor |
|-------|-------|
| Build command | `npm run build` |
| Publish directory | `dist` |

5. Variables opcionales:

| Variable | Uso |
|----------|-----|
| `VITE_API_URL` | URL publica del backend demo si existe. |

6. Publicar y abrir la URL generada.

## Explicacion de `netlify.toml`

`netlify.toml` define el build del frontend y redirige `/*` hacia `/index.html` con status `200`. Esto conserva el soporte para rutas internas de React Router.

## Render para backend demo posterior

El backend demo puede publicarse despues como servicio Node en Render:

| Campo | Valor |
|-------|-------|
| Root directory | `backend` |
| Build command | `npm install` |
| Start command | `npm start` |
| Environment | Node |

Variables sugeridas:

- `PORT`: Render la asigna automaticamente.
- `CORS_ORIGIN`: URL publica del frontend.

## Como validar la URL publica

Abrir la URL publicada y verificar:

- `/`
- `/login`
- `/aprendiz`
- `/instructor`
- `/admin`
- `/zona/1`
- `/zona/2`
- `/zona/3`
- `/zona/4`
- `/reporte`
- `/manifest.webmanifest`
- `/service-worker.js`

Tambien validar:

- Login aprendiz, instructor y administrador.
- Exportacion PDF y Excel.
- Instalacion PWA.
- Uso en celular.
- Persistencia en `localStorage`.

## Advertencias

- El backend real aun no esta conectado.
- No hay Supabase/PostgreSQL real.
- No hay JWT real.
- No hay autenticacion institucional.
- El backend demo usa datos en memoria.
- El frontend sigue funcionando en modo local/offline con `localStorage`.
- La validacion institucional SENA queda para una fase posterior.
