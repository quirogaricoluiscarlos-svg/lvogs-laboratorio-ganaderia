# 20. Monitoreo Piloto

## Objetivo

Definir que se debe observar durante el piloto academico de LVOGS, como registrar incidencias y que criterios usar para decidir si el piloto puede ampliarse.

## Que revisar durante el piloto

- Acceso inicial y comprension del login demo.
- Separacion de roles aprendiz, instructor y administrador.
- Flujo completo del aprendiz por las cuatro zonas.
- Guardado de evidencias.
- XP, nivel, insignias y desbloqueo progresivo.
- Exportacion PDF y Excel del Plan Integral.
- Panel Instructor: filtros, tabla, detalle y exportacion de ficha.
- Panel Administrador: usuarios, fichas, asignaciones, logs y exportacion global.
- Comportamiento PWA e instalacion.
- Funcionamiento en celular.
- Persistencia local despues de cerrar y abrir navegador.
- Claridad de las instrucciones de Chigui.

## Errores que deben reportar aprendices

- No puede ingresar.
- La pantalla queda en blanco.
- Una zona no abre.
- Una actividad no responde.
- Un formulario no guarda.
- No aparece XP, insignia o desbloqueo esperado.
- El reporte no carga.
- PDF o Excel no se descarga.
- Se pierde el avance.
- El aviso offline aparece de forma inesperada.
- En celular no se puede leer o pulsar un control.

## Errores que debe observar el instructor

- Aprendices que no avanzan por bloqueo tecnico.
- Diferencias entre avance observado y avance mostrado en tabla.
- Evidencias incompletas o no visibles.
- Rubricas que no guardan calificacion demo.
- Filtros que no reflejan correctamente la ficha.
- Exportacion Excel incompleta.
- Confusion recurrente en una zona o actividad.
- Problemas de rendimiento en equipos lentos.

## Checklist de navegacion

| Ruta | Validar | Estado piloto |
|------|---------|---------------|
| `/` | Redireccion a login | Pendiente URL publica |
| `/login` | Carga login demo | Pendiente URL publica |
| `/aprendiz` | Acceso con aprendiz | Pendiente URL publica |
| `/instructor` | Acceso con instructor | Pendiente URL publica |
| `/admin` | Acceso con administrador | Pendiente URL publica |
| `/zona/1` | Zona Linea Base | Pendiente URL publica |
| `/zona/2` | Zona Planeacion | Pendiente URL publica |
| `/zona/3` | Zona Analitica | Pendiente URL publica |
| `/zona/4` | Zona Mejoramiento | Pendiente URL publica |
| `/reporte` | Plan Integral | Pendiente URL publica |

## Checklist de exportaciones

| Exportacion | Accion | Resultado esperado | Estado piloto |
|-------------|--------|--------------------|---------------|
| PDF aprendiz | `Exportar PDF` en `/reporte` | Descarga `plan-integral-lvogs.pdf` | Pendiente manual |
| Excel aprendiz | `Exportar Excel` en `/reporte` | Descarga `plan-integral-lvogs.xlsx` | Pendiente manual |
| Excel instructor | `Exportar ficha` | Descarga seguimiento de ficha | Pendiente manual |
| Excel administrador | `Exportar reporte global` | Descarga reporte global | Pendiente manual |

## Checklist PWA

| Prueba | Resultado esperado | Estado piloto |
|--------|--------------------|---------------|
| Abrir `/manifest.webmanifest` | HTTP 200 | Pendiente URL publica |
| Abrir `/service-worker.js` | HTTP 200 | Pendiente URL publica |
| Instalar en escritorio | App standalone | Pendiente manual |
| Agregar a pantalla de inicio en celular | Icono instalado | Pendiente manual |
| Recargar sin conexion despues del primer acceso | Shell principal disponible | Pendiente manual |
| Ver aviso offline | Mensaje claro de modo local | Pendiente manual |

## Checklist movil

- Pantalla de login legible.
- Boton de ingreso visible.
- Dashboard aprendiz sin solapamientos.
- Mapa operativo usable con toque.
- Tarjetas de momentos legibles.
- Formularios de evidencia editables.
- Botones de guardar y volver visibles.
- Reporte navegable.
- Panel instructor usable al menos en modo consulta.
- Panel administrador revisable en celular, aunque se recomienda escritorio.

## Formato de reporte de incidencias

```txt
Codigo de incidencia:
Fecha y hora:
Rol:
Usuario demo:
Dispositivo:
Navegador:
URL o ruta:
Accion realizada:
Resultado esperado:
Resultado observado:
Impacto:
Captura o video:
Se repite siempre:
Observaciones:
```

## Clasificacion de severidad

| Severidad | Criterio |
|----------|----------|
| Alta | Impide login, avance, guardado de evidencias o exportacion final. |
| Media | Permite continuar, pero genera confusion o perdida parcial de funcionalidad. |
| Baja | Error visual, texto menor, advertencia no bloqueante. |

## Criterios para ampliar el piloto

Se puede ampliar el piloto si:

- Login de los tres roles funciona.
- Aprendiz completa las cuatro zonas.
- Evidencias quedan guardadas.
- PDF y Excel se descargan.
- Instructor puede revisar al menos una ficha.
- Administrador puede consultar usuarios, fichas y logs.
- No hay errores de severidad alta abiertos.
- La experiencia movil es aceptable para el grupo objetivo.
