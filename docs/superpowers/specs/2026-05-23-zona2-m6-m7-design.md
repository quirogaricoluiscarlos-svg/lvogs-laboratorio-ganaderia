# Diseño — Zona 2 M6 y M7 (Planeación)

**Fecha:** 2026-05-23  
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles  
**Scope:** Zona 2 Momento 6 (Evidencia) y Momento 7 (Retroalimentación)

---

## Contexto

Zona 2 tiene M1–M5 implementados. Faltan los momentos de cierre:
- **M6 Evidencia** — el aprendiz produce un documento de plan de mejora ganadero
- **M7 Retroalimentación** — resumen de zona, insignia y confirmación

El patrón sigue exactamente el mismo de Zona 1 M6/M7, adaptado al contexto de Planeación (RAP 2).

---

## M6 — Evidencia: Plan de Mejora Ganadero

### Estructura visual
1. Banner verde gradiente — título "EVIDENCIA: PLAN DE MEJORA GANADERO", chip "RAP 2 — Planeación"
2. Card read-only — presupuesto de M4 (ingresos, egresos, margen bruto) como referencia
3. Formulario — 4 textareas obligatorias (mín. 30 chars cada una):
   - **Objetivo del plan** — qué quiere lograr en El Porvenir
   - **Acciones prioritarias** — al menos 3 acciones concretas de mejora
   - **Cronograma estimado** — tiempos y responsables
   - **Indicadores de seguimiento** — cómo va a medir el progreso
4. Botón "Entregar plan →" — habilitado cuando todos los campos son válidos
5. Card de confirmación post-envío — "+20 XP. Tu plan quedó guardado en el Plan Integral"

### Hook: `useEvidenciaZ2M6`
- Estado: 4 strings (objetivo, acciones, cronograma, indicadores) + `enviado: boolean`
- `valido`: todos los campos ≥ 30 caracteres
- `enviar()`: setEnviado(true)
- Recibe `yaCompletado` para pre-rellenar en revisita

### Lógica de completado
```
guardarDecisionNarrativa('m6', JSON.stringify({ objetivo, acciones, cronograma, indicadores }))
agregarXP({ cantidad: 20, motivo: 'Plan de mejora de El Porvenir entregado' })
completarMomento('zona2', 'm6')
```

### Navegación
- Anterior → `/aprendiz/zona2/m5`
- Siguiente → `/aprendiz/zona2/m7` (habilitado solo si `enviado`)

---

## M7 — Retroalimentación: Zona 2 Completada

### Estructura visual
1. Banner verde — "RETROALIMENTACIÓN: ZONA 2 COMPLETADA", chip "RAP 2 — Planeación"
2. Card de logros — badges M1–M6 completados + XP total de sesión
3. Card de perfil — texto adaptado a planeación según perfil del aprendiz (observador/comunicador, guardado en `decisionesNarrativas.m1`)
4. Card de insignia — "Planificador Eficiente", borde y fondo amarillo, descripción de la competencia
5. Checkbox — "He revisado mi plan y estoy listo para continuar" → habilita botón Siguiente → `/aprendiz`
6. Chigui contexto "cierre"

### Textos de perfil (planeación)
- **observador** → "Tu metodicidad al planear marca la diferencia. Cada dato del presupuesto fue un insumo para decisiones más sólidas."
- **comunicador** → "Planear con visión de equipo es tu fortaleza. Tu capacidad de escuchar al entorno guió un plan más realista y ejecutable."
- *(default)* → "Has completado la planeación de El Porvenir con rigor técnico."

### Lógica de completado (al montar, una sola vez)
```
desbloquearInsignia('planificador_eficiente')
agregarXP({ cantidad: 15, motivo: 'Zona 2 completada' })
completarMomento('zona2', 'm7')
```

### Navegación
- Anterior → `/aprendiz/zona2/m6`
- Siguiente → `/aprendiz` (habilitado solo si `checked`)

---

## Archivos

| Acción | Ruta |
|--------|------|
| Crear | `src/pages/zona2/Momento6Evidencia.tsx` |
| Crear | `src/pages/zona2/Momento7Retroalimentacion.tsx` |
| Crear | `src/pages/zona2/hooks/useEvidenciaZ2M6.ts` |
| Modificar | `src/pages/zona2/Zona2Router.tsx` — agregar rutas `m6` y `m7` |

---

## Self-review

- Sin TBDs ni secciones incompletas
- Consistente con patrón Z1 M6/M7
- Scope acotado: 4 archivos, sin nuevas dependencias
- Sin ambigüedades: campos y validaciones explícitas
