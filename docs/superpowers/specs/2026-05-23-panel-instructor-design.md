# Panel del Instructor — Design Spec

## Goal

Reemplazar el placeholder `PanelInstructor.tsx` con un panel funcional que permita al instructor ver el progreso de su ficha, revisar y calificar evidencias con rúbrica, y exportar reportes en CSV y PDF. Todo en modo demo (datos hardcoded en frontend, sin backend).

## Architecture

Panel de una sola página con navegación por tabs. La ruta `/instructor` ya existe en `App.tsx` y apunta a `PanelInstructor.tsx`. No se añaden sub-rutas.

### Archivos a crear

```
src/pages/instructor/
  PanelInstructor.tsx                ← modificar: integrar tabs y hook
  data/
    aprendicesDemo.ts                ← crear: 6 aprendices con progreso variado
  hooks/
    usePanelInstructor.ts            ← crear: estado compartido entre tabs
  components/
    TabDashboard.tsx                 ← crear: tabla de progreso del grupo
    TabEvidencias.tsx                ← crear: rúbrica por zona y aprendiz
    TabExportar.tsx                  ← crear: exportación CSV y PDF
```

### Estado compartido (usePanelInstructor)

```typescript
type Tab = 'dashboard' | 'evidencias' | 'exportar'
type NivelRubrica = 'insuficiente' | 'basico' | 'competente' | 'avanzado'

interface CalificacionZona {
  criterios: Record<string, NivelRubrica>
  comentario: string
  guardada: boolean
}

// Keyed por `${aprendizId}-zona${n}`
type Calificaciones = Record<string, CalificacionZona>
```

El hook expone: `tab`, `setTab`, `aprendizSeleccionado`, `setAprendizSeleccionado`, `calificaciones`, `guardarCalificacion`.

---

## Datos Demo

**Ficha:** DEMO-2025 — Técnico en Producción Ganadera, instructor Carlos Mendoza.

**6 aprendices** con progreso variado:

| ID | Nombre | Zonas completadas | XP | Nivel | Insignias |
|---|---|---|---|---|---|
| ap-1 | Ana García | Z1 Z2 Z3 Z4 | 320 | profesional | 4 |
| ap-2 | Luis Torres | Z1 Z2 Z3 Z4 | 310 | profesional | 4 |
| ap-3 | Sofía Martínez | Z1 Z2 Z3 | 280 | técnico | 3 |
| ap-4 | Carlos Ruiz | Z1 Z2 Z3 | 245 | técnico | 3 |
| ap-5 | María López | Z1 Z2 | 160 | técnico | 2 |
| ap-6 | Juan Pérez | Z1 | 85 | aprendiz | 1 |

Cada aprendiz tiene una evidencia texto por cada zona completada (simulando el M6 entregado). El texto es un párrafo realista de ~80 palabras sobre la finca El Porvenir.

---

## Tab 1 — Dashboard

**Header:** nombre del instructor, nombre de ficha, fecha actual.

**Estadísticas del grupo (3 cards):**
- Progreso promedio: zonas completadas promedio del grupo (ej. 2.8 / 4)
- XP promedio del grupo
- Aprendices con ciclo PHVA completo (zonas 1-4)

**Tabla de aprendices:**
- Columnas: Nombre, Zonas (badges de color Z1=verde, Z2=azul, Z3=tierra, Z4=purple), XP, Nivel (badge), Insignias (count), Acción
- La fila es clickeable: botón "Ver evidencias →" que cambia a Tab Evidencias y pre-selecciona ese aprendiz

---

## Tab 2 — Evidencias y Rúbrica

**Selector de aprendiz:** dropdown con los 6 aprendices. Al cambiar, muestra sus zonas completadas.

**Por cada zona completada del aprendiz seleccionado:**

Un card expandible con:
1. **Evidencia entregada:** bloque de texto gris con el contenido de M6
2. **Rúbrica:** 3 criterios con selector de 4 niveles cada uno

   | Zona | Criterio 1 | Criterio 2 | Criterio 3 |
   |---|---|---|---|
   | Z1 Diagnóstico | Descripción del estado actual | Identificación de problemas | Propuesta de solución |
   | Z2 Planeación | Coherencia del presupuesto | Priorización de acciones | Viabilidad del plan |
   | Z3 Analítica | Interpretación de indicadores | Análisis de tendencias | Conclusiones técnicas |
   | Z4 Mejoramiento | Identificación de causa raíz | Plan de acción correctivo | Compromisos del equipo |

3. **Comentario libre:** textarea para retroalimentación del instructor
4. **Botón "Guardar calificación":** activo solo si los 3 criterios están seleccionados. Al guardar, muestra badge "✓ Calificada" y el botón desaparece.

Los niveles de rúbrica se muestran como botones tipo pill seleccionables:
`Insuficiente | Básico | Competente | Avanzado`

---

## Tab 3 — Exportar

Dos botones independientes con descripción de qué incluye cada uno.

### CSV
- Generado en JavaScript puro con `URL.createObjectURL` + `Blob`
- Nombre de archivo: `reporte-lvogs-YYYYMMDD.csv`
- Columnas: Nombre, Email, Zonas Completadas, XP Total, Nivel, Insignias, Zonas Calificadas
- Una fila por aprendiz

### PDF
- Usa `window.print()` con estilos `@media print` en un `<div id="print-area">` oculto en pantalla
- Contenido impreso: encabezado (LVOGS / Ficha DEMO-2025 / Fecha), tabla del grupo con progreso, resumen estadístico, listado de calificaciones guardadas en sesión
- El `<div>` de impresión se renderiza siempre (oculto con CSS), al hacer click en "Exportar PDF" se llama `window.print()`

---

## Diseño Visual

Sigue los patrones existentes del proyecto:
- Header verde SENA (`bg-sena-verde text-white`) igual que el Dashboard del aprendiz
- Cards con `className="card p-6"` y `space-y-4`
- Tabs como botones con estado activo: `border-b-2 border-sena-verde text-sena-verde` vs `text-gray-500`
- Badges de zona: Z1=`badge-verde`, Z2=`bg-blue-100 text-lvogs-azul`, Z3=`bg-amber-100 text-lvogs-tierra`, Z4=`bg-purple-100 text-purple-700`
- Niveles de rúbrica con colores: insuficiente=rojo, basico=amarillo, competente=azul, avanzado=verde

---

## Restricciones

- Sin librerías nuevas (ni jsPDF, ni react-table, ni nada extra)
- Las calificaciones solo persisten en memoria de sesión (se pierden al recargar — aceptable en demo)
- El panel solo es accesible si `usuario.rol === 'instructor'` (ya controlado por `App.tsx` con `esRol`)
- TypeScript estricto, sin errores en `tsc --noEmit`
