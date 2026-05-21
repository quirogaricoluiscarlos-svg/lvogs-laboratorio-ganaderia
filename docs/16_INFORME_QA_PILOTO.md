# 16. Informe QA Piloto

## Estado general

LVOGS queda en estado apto para piloto tecnico controlado, con frontend compilando correctamente, rutas principales disponibles en preview, PWA publicada como recursos estaticos, backend demo verificable y documentacion de prueba piloto creada.

El piloto debe ejecutarse como prueba academica controlada. No corresponde todavia a despliegue institucional definitivo porque siguen pendientes base de datos real, autenticacion institucional, validacion juridica completa, xAPI/LTI e IA avanzada.

## Pruebas realizadas

| Area | Prueba | Resultado |
|------|--------|-----------|
| Frontend | `npm run build` | Correcto |
| Preview | `npm run preview` | Correcto |
| Rutas | `/login` | HTTP 200 |
| Rutas | `/aprendiz` | HTTP 200 |
| Rutas | `/instructor` | HTTP 200 |
| Rutas | `/admin` | HTTP 200 |
| Rutas | `/zona/1` | HTTP 200 |
| Rutas | `/zona/2` | HTTP 200 |
| Rutas | `/zona/3` | HTTP 200 |
| Rutas | `/zona/4` | HTTP 200 |
| Rutas | `/reporte` | HTTP 200 |
| PWA | `/manifest.webmanifest` | HTTP 200 |
| PWA | `/service-worker.js` | HTTP 200 |
| Backend demo | `/api/health` | HTTP 200 si backend esta activo |
| Backend demo | `/api/users` | HTTP 200 si backend esta activo |
| Backend demo | `/api/progress` | HTTP 200 si backend esta activo |

## Hallazgos

| Hallazgo | Severidad | Estado | Accion |
|----------|-----------|--------|--------|
| `README.md` estaba desactualizado y describia FASE 0. | Media | Corregido | Se actualizo a estado FASE 13 y comandos actuales. |
| `/zona/:zoneId` y `/reporte` no estaban protegidas por `RequireRole`. | Media | Corregido | Se agrego guard de rol aprendiz. |
| Vite reporta advertencia de chunks grandes por librerias PDF/Excel. | Baja | Pendiente aceptado | No bloquea piloto; optimizar en fase posterior con lazy loading si se requiere. |
| Validacion visual responsive no automatizada. | Media | Pendiente | Ejecutar revision manual en escritorio y movil antes de prueba con grupo. |
| Exportaciones requieren confirmacion manual de descarga en navegador. | Media | Pendiente | Validar PDF/Excel desde botones reales en navegador. |
| Flujos de completar zonas requieren prueba manual e2e. | Media | Pendiente | Hacer recorrido con aprendiz demo limpiando `localStorage`. |

## Errores corregidos

- Se actualizo `README.md` para reflejar el estado actual del proyecto.
- Se reforzo separacion de roles protegiendo `/zona/:zoneId` y `/reporte` con rol aprendiz.
- Se creo una matriz QA piloto con casos de prueba, estados y observaciones.

## Errores pendientes

No hay errores de compilacion pendientes.

Pendientes de validacion manual:

- Descargar PDF del Plan Integral desde navegador.
- Descargar Excel del Plan Integral desde navegador.
- Descargar Excel de ficha desde Panel Instructor.
- Descargar Excel global desde Panel Administrador.
- Completar las cuatro zonas con un usuario aprendiz y verificar XP, insignias y desbloqueo.
- Probar modo offline y PWA instalada desde DevTools/Application o dispositivo real.
- Revisar responsive en celular.

## Recomendaciones antes del piloto

1. Ejecutar una prueba manual de 30 a 45 minutos con un aprendiz demo.
2. Limpiar `localStorage` antes de iniciar cada prueba controlada.
3. Probar en al menos un celular Android con Chrome.
4. Probar en escritorio con Chrome o Edge.
5. Registrar errores con ruta, usuario, accion realizada, captura y hora aproximada.
6. No usar datos personales reales en esta version.
7. Mantener backend demo como opcional; el frontend debe poder operar localmente.

## Decision QA

Estado recomendado: aprobado para piloto academico controlado, condicionado a una prueba manual final de recorrido completo y exportaciones desde navegador.
