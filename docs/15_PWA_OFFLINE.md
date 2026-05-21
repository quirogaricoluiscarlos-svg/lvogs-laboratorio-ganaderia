# 15. PWA y Modo Offline

## Que es PWA

Una Progressive Web App permite instalar LVOGS desde el navegador y conservar recursos basicos en cache para mejorar la experiencia cuando hay conectividad limitada.

## Que funciona offline en LVOGS

- Carga del shell principal de la aplicacion despues del primer acceso.
- Navegacion SPA previamente cacheada.
- Uso de datos demo y `localStorage`.
- Progreso, evidencias y decisiones locales.
- Exportaciones que no dependan de backend.

## Que se guarda localmente

- Usuario activo.
- Progreso por zona.
- Evidencias.
- Decisiones.
- Estado de sincronizacion.
- Cola de pendientes para sincronizar.

## Limites del modo offline

- No se puede consultar backend si no hay conexion.
- No hay autenticacion institucional.
- No hay subida real de archivos.
- No hay garantia de cache completo si el primer acceso no termino correctamente.

## Como instalar

En escritorio:

1. Abrir LVOGS en Chrome, Edge u otro navegador compatible.
2. Esperar el boton `Instalar LVOGS` o usar el icono de instalacion del navegador.
3. Confirmar instalacion.

En celular:

1. Abrir la URL publica.
2. Usar `Agregar a pantalla de inicio`.
3. Abrir LVOGS desde el icono instalado.

## Limpiar cache si hay errores

1. Abrir DevTools.
2. Ir a Application.
3. En Service Workers, usar Unregister.
4. En Storage, limpiar Cache Storage y Local Storage si se requiere reinicio completo.
5. Recargar la aplicacion.
