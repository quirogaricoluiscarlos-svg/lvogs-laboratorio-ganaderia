# 02. Arquitectura

## Objetivo de arquitectura

Definir una base modular, escalable y trazable para construir LVOGS por fases, separando interfaz, datos, simuladores, servicios, roles y documentación.

## Capas previstas

| Capa | Responsabilidad |
|------|-----------------|
| Frontend | Experiencia de usuario, navegación, dashboards, zonas, formularios, simuladores visuales y exportaciones. |
| Servicios de frontend | Autenticación demo, progreso, gamificación, almacenamiento local, exportación PDF/Excel y sincronización futura. |
| Datos demo | Usuarios, fichas, insignias, indicadores, rúbricas, escenarios, contenido RAP y diálogos de Chigui. |
| Backend | API Node/Express para usuarios, progreso, evidencias, reportes y administración. |
| Base de datos | Modelo relacional para persistencia institucional posterior. |
| PWA | Instalación, funcionamiento offline parcial y persistencia local. |

## Tecnologías base

Frontend:

- Vite
- React
- React Router
- CSS modular por capas
- Chart.js
- SweetAlert2
- Anime.js
- Leaflet
- jsPDF
- SheetJS

Backend:

- Node.js
- Express.js
- PostgreSQL
- Supabase opcional para piloto

## Estructura modular prevista

```txt
src/
|-- router/
|-- styles/
|-- assets/
|-- data/
|-- components/
|-- pages/
|-- modules/
|-- simulators/
|-- services/
`-- pwa/
```

## Separación por roles

Los roles no deben mezclarse:

- Aprendiz: actividades, zonas, evidencias, progreso, XP, insignias y plan integral.
- Instructor: seguimiento de fichas, revisión, rúbricas, retroalimentación y reportes.
- Administrador: usuarios, fichas, asignaciones, contenidos, métricas y logs.

## Módulos principales

1. Autenticación y roles.
2. Dashboard del aprendiz.
3. Mapa de finca.
4. Zona 1 — Diagnóstico.
5. Zona 2 — Planeación.
6. Zona 3 — Analítica.
7. Zona 4 — Mejoramiento.
8. Gamificación.
9. Evidencias.
10. Motor documental.
11. Exportación PDF / Excel.
12. Panel Instructor.
13. Panel Administrador.
14. Persistencia local.
15. Backend y base de datos.
16. PWA.
17. Despliegue piloto.

## Estrategia por fases

FASE 0 organiza documentación, estructura y trazabilidad. Las fases siguientes deben crear primero una versión navegable y funcional, luego persistencia, reportes, backend, PWA y despliegue.

## Criterios técnicos iniciales

- No implementar código complejo en FASE 0.
- Crear estructura clara antes de implementar pantallas.
- Usar datos demo antes de conectar backend.
- Mantener documentos actualizados al cerrar cada fase.

## Backend demo inicial

Desde FASE 10 el proyecto incluye una base backend en `backend/` con Node.js y Express. Esta API funciona como preparacion de persistencia real futura y expone rutas demo de solo lectura para salud del servicio, usuarios, fichas, progreso, evidencias, decisiones, insignias, reportes y logs.

El frontend se mantiene operativo con `localStorage` y autenticacion demo. La API Express no reemplaza todavia la persistencia local, no implementa JWT completo y no conecta PostgreSQL real en esta fase.

## Conexion hibrida frontend-backend

Desde FASE 11 el frontend incluye una capa API en `src/services/api.client.js` y una capa de sincronizacion en `src/services/sync.service.js`. El comportamiento es progresivo:

- Si el backend responde, se habilita modo hibrido y se pueden enviar progreso, evidencias, decisiones y reportes.
- Si el backend no responde, el sistema conserva modo local y sigue usando `localStorage`.
- `SyncStatus` muestra estado de conexion, ultima sincronizacion y pendientes locales.
- No se elimina `localStorage` ni se reemplaza la autenticacion demo.

Estructura backend actual:

```txt
backend/
|-- server.js
|-- package.json
|-- controllers/
|-- routes/
|-- models/
|-- middleware/
|-- database/
`-- exports/
```
