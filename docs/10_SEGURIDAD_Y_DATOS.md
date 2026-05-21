# 10. Seguridad y Datos

## Objetivo

Definir reglas iniciales para manejo de datos academicos, acceso por roles y trazabilidad del entorno LVOGS.

## Alcance actual

LVOGS inicia como prototipo academico funcional. En esta fase no se implementa seguridad productiva completa ni validacion institucional oficial.

## Roles

Los roles deben mantenerse separados:

- Aprendiz.
- Instructor.
- Administrador.

No se deben mezclar permisos ni vistas entre roles.

## Datos tratados

Datos previstos:

- Datos de acceso.
- Datos academicos.
- Progreso.
- Evidencias.
- Resultados de simuladores.
- Retroalimentacion.
- Reportes.
- Logs de actividad.

## Texto de aceptacion de tratamiento de datos

> **Aceptacion de tratamiento de datos:**
>
> Acepto el tratamiento de mis datos academicos, de acceso, progreso, evidencias y resultados dentro del entorno LVOGS exclusivamente con fines formativos, evaluativos y de seguimiento pedagogico. Entiendo que esta version corresponde a un entorno academico de prueba y que una fase institucional posterior podra complementar o ajustar esta politica.

## Principios minimos

- Recoger solo datos necesarios para la experiencia formativa.
- Informar el uso academico de los datos.
- Separar accesos por rol.
- No exponer datos de aprendices a otros aprendices.
- Registrar acciones relevantes.
- Permitir exportacion de evidencias y reportes segun rol.

## Sincronizacion demo FASE 11

La conexion frontend-backend es de prueba academica. No implementa JWT real, PostgreSQL real ni autenticacion institucional. Si el backend no responde, el sistema trabaja localmente para no afectar la experiencia formativa. Los datos enviados a la API demo deben tratarse como simulados y no como almacenamiento institucional oficial.

## Seguridad futura

En fases posteriores se deben definir:

- Autenticacion robusta.
- Autorizacion por rol.
- Hash de contrasenas.
- Variables de entorno.
- Validacion de entradas.
- Proteccion de rutas.
- Politicas de acceso a base de datos.
- Copias de seguridad.
- Auditoria basica.

## Nota

La validacion juridica e institucional formal podra adelantarse en una fase institucional posterior.
