# 21. Checklist de Despliegue

## Estado

Checklist operativo para publicar LVOGS en Vercel o Netlify como piloto academico.

## Checklist tecnico local

| Item | Estado | Observacion |
|------|--------|-------------|
| `npm run dev` disponible | Aprobado | Script existe en `package.json`. |
| `npm run build` disponible | Aprobado | Script existe en `package.json`. |
| `npm run preview` disponible | Aprobado | Script existe en `package.json`. |
| Build local aprobado | Aprobado | Validado en FASE 14. |
| Preview local aprobado | Aprobado | Validado en FASE 14. |
| `dist/` generado correctamente | Aprobado | Generado por Vite. |
| Rutas principales aprobadas | Aprobado | HTTP 200 local en preview. |
| Manifest aprobado | Aprobado | `/manifest.webmanifest` responde 200. |
| Service worker aprobado | Aprobado | `/service-worker.js` responde 200. |
| `vercel.json` aprobado | Aprobado | Rewrite SPA hacia `index.html`. |
| `netlify.toml` aprobado | Aprobado | Redirect SPA hacia `index.html`. |
| `.gitignore` creado | Aprobado | Excluye dependencias, build y `.env`. |

## Checklist de publicacion

| Item | Estado | Observacion |
|------|--------|-------------|
| Repositorio Git creado | Pendiente manual | Ejecutar `git init`. |
| Primer commit creado | Pendiente manual | Ejecutar `git add .` y `git commit`. |
| Repositorio GitHub creado | Pendiente manual | Crear repo vacio en GitHub. |
| Push a GitHub | Pendiente manual | Ejecutar `git push -u origin main`. |
| Proyecto creado en Vercel | Pendiente manual | Importar repo desde GitHub. |
| Build command configurado | Pendiente manual | `npm run build`. |
| Output directory configurado | Pendiente manual | `dist`. |
| Despliegue creado | Pendiente manual | Esperar deploy exitoso. |
| URL publica validada | Pendiente manual | Abrir URL generada. |
| Netlify alternativo configurado | Opcional | Usar `netlify.toml`. |

## Checklist de rutas publicas

| Ruta | Estado local | Estado URL publica |
|------|--------------|--------------------|
| `/` | Aprobado | Pendiente |
| `/login` | Aprobado | Pendiente |
| `/aprendiz` | Aprobado | Pendiente |
| `/instructor` | Aprobado | Pendiente |
| `/admin` | Aprobado | Pendiente |
| `/zona/1` | Aprobado | Pendiente |
| `/zona/2` | Aprobado | Pendiente |
| `/zona/3` | Aprobado | Pendiente |
| `/zona/4` | Aprobado | Pendiente |
| `/reporte` | Aprobado | Pendiente |
| `/manifest.webmanifest` | Aprobado | Pendiente |
| `/service-worker.js` | Aprobado | Pendiente |

## Checklist funcional posterior al despliegue

| Prueba | Estado |
|--------|--------|
| Login aprendiz | Pendiente manual |
| Login instructor | Pendiente manual |
| Login administrador | Pendiente manual |
| Recorrido Zona 1 | Pendiente manual |
| Recorrido Zona 2 | Pendiente manual |
| Recorrido Zona 3 | Pendiente manual |
| Recorrido Zona 4 | Pendiente manual |
| Desbloqueo progresivo | Pendiente manual |
| Prueba PDF aprendiz | Pendiente manual |
| Prueba Excel aprendiz | Pendiente manual |
| Prueba Excel instructor | Pendiente manual |
| Prueba Excel administrador | Pendiente manual |
| Prueba en celular | Pendiente manual |
| Prueba de instalacion PWA | Pendiente manual |
| Prueba modo offline | Pendiente manual |

## Comandos de referencia

```powershell
npm install
npm run build
npm run preview
```

Git:

```powershell
git init
git add .
git commit -m "Publicacion piloto LVOGS"
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```
