# 09. Modelo de Datos

## Objetivo

Definir el modelo inicial de informacion para LVOGS, primero con datos demo y persistencia local, luego con API backend y finalmente con base de datos relacional.

## Entidades principales

| Entidad | Descripcion |
|---------|-------------|
| Usuario | Persona que accede al sistema. Puede ser aprendiz, instructor o administrador. |
| Ficha | Grupo formativo asignado a uno o mas instructores. |
| Progreso | Avance del aprendiz por RAP, zona, actividad y evidencia. |
| Evidencia | Registro generado por el aprendiz durante las actividades. |
| Rubrica | Criterios de evaluacion usados por el instructor. |
| Insignia | Logro de gamificacion. |
| Decision | Registro de decisiones tomadas en escenarios y simuladores. |
| Reporte | Documento consolidado para aprendiz, instructor o administrador. |
| Log | Registro de actividad relevante. |

## Archivos demo actuales

```txt
src/data/
|-- users.demo.json
|-- fichas.demo.json
|-- badges.json
|-- rubrics.json
|-- rap_content.json
|-- chigui_dialogs.json
`-- logs.demo.json

backend/database/
`-- demo.data.js
```

## Modelo relacional inicial

Tablas propuestas en `database/schema.sql`:

- users
- fichas
- progress
- evidences
- decision_logs
- badges
- user_badges
- reports
- activity_logs

`database/seed.sql` incluye datos demo iniciales para aprendiz, instructor, administrador, ficha, insignias, progreso, evidencias, decisiones, reportes y logs.

## Relaciones clave

- Un usuario tiene un rol.
- Un aprendiz pertenece a una ficha.
- Un instructor puede estar asignado a varias fichas.
- Una ficha puede tener varios aprendices.
- Un aprendiz tiene progreso por RAP.
- Un progreso puede tener evidencias.
- Una evidencia puede ser evaluada con rubrica en fases posteriores.
- Un aprendiz puede obtener muchas insignias.
- Un reporte consolida evidencias, progreso y resultados.

## Estado FASE 10

- Backend Express demo creado en `backend/`.
- Rutas demo de solo lectura disponibles bajo `/api`.
- No hay conexion real a PostgreSQL todavia.
- No se reemplaza `localStorage`.
- No se implementa JWT completo.

## Estado FASE 11

- Capa API frontend creada.
- Sincronizacion hibrida local/servidor creada.
- Evidencias, decisiones, progreso y reportes pueden enviarse al backend demo.
- Se conserva `localStorage` como fuente de continuidad operativa.
- La cola local de pendientes queda registrada para sincronizacion posterior.

## Pendientes posteriores

- Conectar PostgreSQL real.
- Definir migraciones versionadas.
- Implementar autenticacion robusta, hash de contrasenas y JWT.
- Sincronizar el frontend con la API sin eliminar la persistencia local hasta contar con estrategia de migracion.
