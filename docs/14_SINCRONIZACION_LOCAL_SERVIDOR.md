# 14. Sincronizacion Local/Servidor

## Objetivo

Definir el modo hibrido de LVOGS para conectar progresivamente el frontend con la API demo sin eliminar `localStorage`.

## Modo hibrido

El frontend intenta consultar `http://localhost:4000/api` o `VITE_API_URL` si existe. Si el backend responde, el sistema marca estado conectado y permite sincronizar datos. Si el backend falla, la experiencia continua en modo local.

## Datos locales

Se mantienen en `localStorage`:

- usuario activo,
- progreso por aprendiz,
- evidencias locales,
- decisiones locales,
- estado de sincronizacion,
- cola de registros pendientes.

## Datos enviados al servidor

En esta fase demo se pueden enviar:

- progreso a `/api/progress`,
- evidencias a `/api/evidences`,
- decisiones a `/api/decisions`,
- reportes a `/api/reports`,
- usuario activo a `/api/users`.

## Sin conexion

Si no hay backend disponible:

- el login demo sigue funcionando con `src/data/users.demo.json`,
- los dashboards siguen usando datos locales/demo,
- las zonas y exportaciones no se bloquean,
- `SyncStatus` muestra modo local o error de conexion,
- los datos nuevos pueden quedar en cola local pendiente.

## Conflictos en fase demo

No hay resolucion avanzada de conflictos. La regla actual es conservadora:

- `localStorage` mantiene continuidad operativa,
- el backend demo recibe copias de datos,
- no se sobrescribe progreso local desde servidor sin una fase posterior de migracion.

## Pendiente institucional

- Autenticacion JWT real.
- PostgreSQL real.
- Versionado de cambios.
- Resolucion de conflictos por fecha y entidad.
- Auditoria completa.
- Cifrado y politicas institucionales.
- Integracion xAPI/LTI si aplica.
