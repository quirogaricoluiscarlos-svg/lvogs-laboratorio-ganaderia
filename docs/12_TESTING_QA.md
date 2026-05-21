# 12. Testing y QA

## Objetivo

Definir y registrar la revision general de calidad, estabilidad, navegacion, roles, rutas, PWA, exportaciones y flujo completo del proyecto LVOGS antes del despliegue piloto con aprendices.

## Alcance de FASE 13

- Frontend React/Vite.
- Login demo por roles.
- Ruta completa del aprendiz.
- Panel Instructor.
- Panel Administrador.
- Motor documental.
- Exportaciones PDF/Excel.
- PWA, manifest y service worker.
- Backend demo si esta disponible.
- Funcionamiento local/offline con `localStorage`.

## Checklist QA Piloto

| Modulo | Caso de prueba | Pasos | Resultado esperado | Estado | Observaciones |
|--------|----------------|-------|--------------------|--------|---------------|
| Build | Compilar frontend | Ejecutar `npm run build` | Build generado sin errores | Completado | Vite puede advertir chunks grandes por PDF/Excel. |
| Preview | Servir build | Ejecutar `npm run preview` | App disponible en puerto preview | Completado | Servidor detenido al finalizar. |
| Rutas SPA | `/login` | Abrir ruta en preview | HTTP 200 y pantalla de login | Completado | Validado por HTTP. |
| Rutas SPA | `/aprendiz` | Abrir ruta en preview | HTTP 200; en navegador redirige si no hay rol aprendiz | Completado | Ruta protegida por rol. |
| Rutas SPA | `/instructor` | Abrir ruta en preview | HTTP 200; en navegador redirige si no hay rol instructor | Completado | Ruta protegida por rol. |
| Rutas SPA | `/admin` | Abrir ruta en preview | HTTP 200; en navegador redirige si no hay rol administrador | Completado | Ruta protegida por rol. |
| Rutas SPA | `/zona/1` a `/zona/4` | Abrir rutas en preview | HTTP 200; acceso protegido para aprendiz | Completado | Se reforzo guard de rol aprendiz. |
| Rutas SPA | `/reporte` | Abrir ruta en preview | HTTP 200; acceso protegido para aprendiz | Completado | Se reforzo guard de rol aprendiz. |
| Login aprendiz | Ingreso demo | Seleccionar aprendiz y clave `Aprendiz123` | Redireccion a `/aprendiz` | Validacion funcional pendiente manual | Build confirma integracion. |
| Login instructor | Ingreso demo | Seleccionar instructor y clave `Instructor123` | Redireccion a `/instructor` | Validacion funcional pendiente manual | Build confirma integracion. |
| Login administrador | Ingreso demo | Seleccionar administrador y clave `Admin123` | Redireccion a `/admin` | Validacion funcional pendiente manual | Build confirma integracion. |
| Dashboard aprendiz | Datos principales | Entrar como aprendiz | Nombre, ficha, XP, nivel, insignias y mapa visibles | Validacion funcional pendiente manual | Requiere navegador para revisar interaccion. |
| Mapa operativo | Zonas RAP | Abrir dashboard aprendiz | Cuatro zonas con estado y acceso | Validacion funcional pendiente manual | El bloqueo depende de `localStorage`. |
| Zona 1 | Flujo RAP 1 | Ingresar a `/zona/1` | Siete momentos, simulador, checklist, juego y evidencia | Validacion funcional pendiente manual | Implementacion compila. |
| Zona 2 | Flujo RAP 2 | Completar Zona 1 e ingresar a `/zona/2` | Planeacion, presupuesto, calendario, decisiones y evidencia | Validacion funcional pendiente manual | Implementacion compila. |
| Zona 3 | Flujo RAP 3 | Completar Zona 2 e ingresar a `/zona/3` | Indicadores, juego, dashboard y evidencia | Validacion funcional pendiente manual | Implementacion compila. |
| Zona 4 | Flujo RAP 4 | Completar Zona 3 e ingresar a `/zona/4` | Causa raiz, correctivos, plan y evidencia | Validacion funcional pendiente manual | Implementacion compila. |
| Progreso | Desbloqueo progresivo | Guardar evidencias RAP | XP, insignias y zonas siguientes actualizadas | Validacion funcional pendiente manual | Requiere prueba de clics en navegador. |
| Reporte | Vista previa | Abrir `/reporte` como aprendiz | Plan Integral con alertas o listo para exportar | Validacion funcional pendiente manual | Ruta protegida por rol aprendiz. |
| Exportacion PDF | Descargar PDF | Clic en Exportar PDF | Archivo `plan-integral-lvogs.pdf` | Validacion funcional pendiente manual | Build valida importacion jsPDF. |
| Exportacion Excel | Descargar Excel | Clic en Exportar Excel | Archivo `plan-integral-lvogs.xlsx` | Validacion funcional pendiente manual | Build valida importacion SheetJS. |
| Panel Instructor | Seguimiento ficha | Entrar como instructor | Selector, resumen, tabla, filtros y detalle | Validacion funcional pendiente manual | Implementacion compila. |
| Panel Instructor | Exportar ficha | Clic Exportar ficha | Excel de seguimiento | Validacion funcional pendiente manual | Build valida servicio. |
| Panel Administrador | Gestion global | Entrar como administrador | Usuarios, fichas, asignaciones y logs visibles | Validacion funcional pendiente manual | Implementacion compila. |
| Panel Administrador | Exportar global | Clic Exportar reporte global | Excel global | Validacion funcional pendiente manual | Build valida servicio. |
| PWA | Manifest | Abrir `/manifest.webmanifest` | HTTP 200 y datos LVOGS | Completado | Validado por HTTP. |
| PWA | Service worker | Abrir `/service-worker.js` | HTTP 200 | Completado | Validado por HTTP. |
| Offline | Aviso offline | Desconectar red en navegador | Aviso de modo local/offline | Validacion manual pendiente | Requiere DevTools/navegador. |
| Backend demo | Health | Abrir `/api/health` | HTTP 200 JSON | Completado si backend esta activo | Validar al ejecutar backend. |
| Backend demo | Usuarios y progreso | Abrir `/api/users` y `/api/progress` | HTTP 200 JSON | Completado si backend esta activo | Validar al ejecutar backend. |

## Errores comunes revisados

| Riesgo | Estado | Observacion |
|--------|--------|-------------|
| Rutas rotas | Sin evidencia en build/preview | Rutas principales respondieron 200. |
| Pantallas en blanco | Sin evidencia en build | No hay errores de compilacion. |
| Botones sin accion | Revision parcial | Botones principales de exportacion y gestion tienen handlers. |
| Datos demo faltantes | Sin evidencia en build | Usuarios, fichas y logs demo existen. |
| `localStorage` inconsistente | Riesgo controlado | Existe fallback demo; pruebas manuales deben limpiar storage entre escenarios. |
| Formularios que no guardan | Pendiente manual | Requiere recorrido de clics por zonas. |
| Exportaciones que no descargan | Pendiente manual | Servicios compilan; descarga debe probarse en navegador. |
| Zonas que no desbloquean | Pendiente manual | Logica implementada; requiere prueba e2e manual. |
| Estilos rotos en movil | Pendiente manual | Requiere inspeccion responsive en navegador. |
| Service worker rompe app | Sin evidencia | Preview respondio rutas y recursos PWA. |

## Comandos de QA

```powershell
npm run build
npm run preview
```

Backend demo:

```powershell
cd backend
npm run dev
```

## Recomendacion QA

Antes del piloto con aprendices se debe ejecutar una sesion manual guiada en navegador con al menos:

- 1 aprendiz completando las cuatro zonas.
- 1 instructor revisando evidencias y exportando ficha.
- 1 administrador revisando usuarios, fichas, logs y exportando reporte global.
- 1 prueba movil real o emulada.
- 1 prueba offline desde una PWA instalada o desde DevTools.
