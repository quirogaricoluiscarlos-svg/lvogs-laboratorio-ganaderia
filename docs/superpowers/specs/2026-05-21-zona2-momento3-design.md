# Zona 2 — Momento 3: Conceptual ("Presupuesto y Calendario Sanitario")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M3 de Zona 2.

---

## Contexto

M3 "Conceptual" de Zona 2 introduce las dos herramientas centrales de la planeación ganadera: el presupuesto (5 pasos) y el calendario sanitario anual. El quiz de 5 preguntas (3 presupuesto + 2 calendario) se completa con cualquier intento — el aprendiz ve su puntaje y avanza sin importar si acertó todo. XP variable: 10 + puntaje × 2.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona2/hooks/useCuestionarioZ2M3.ts` |
| Crear | `frontend/src/pages/zona2/Momento3Conceptual.tsx` |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` — reemplazar `MomentoStub num={3}` |

---

## Hook `useCuestionarioZ2M3`

Idéntico en estructura a `useCuestionarioM3` de Zona 1 (mismo patrón `respuestas → completado → enviar → enviado`).

### Preguntas

```ts
const PREGUNTAS = [
  // Presupuesto
  {
    id: 'q_p1',
    texto: '¿Cuál es el primer paso para construir un presupuesto ganadero?',
    opciones: [
      'Identificar todas las fuentes de ingreso esperadas (venta de leche, carne, animales).',
      'Calcular el margen bruto del período anterior.',
      'Listar los egresos fijos del mes.',
      'Contactar al banco para pedir un préstamo.',
    ],
    correcta: 'Identificar todas las fuentes de ingreso esperadas (venta de leche, carne, animales).',
  },
  {
    id: 'q_p2',
    texto: '¿Qué muestra el margen bruto en un presupuesto?',
    opciones: [
      'El total de los egresos del período.',
      'La diferencia entre ingresos totales y egresos totales del período.',
      'El porcentaje de ganancia sobre cada animal vendido.',
      'El saldo de la cuenta bancaria al cierre del mes.',
    ],
    correcta: 'La diferencia entre ingresos totales y egresos totales del período.',
  },
  {
    id: 'q_p3',
    texto: '¿Qué debe hacerse cuando el presupuesto muestra un déficit?',
    opciones: [
      'Cerrar la finca temporalmente.',
      'Ignorarlo si es pequeño.',
      'Revisar y recortar egresos no esenciales o ajustar los ingresos proyectados.',
      'Vender todos los animales de inmediato.',
    ],
    correcta: 'Revisar y recortar egresos no esenciales o ajustar los ingresos proyectados.',
  },
  // Calendario sanitario
  {
    id: 'q_c1',
    texto: '¿Qué actividad sanitaria es obligatoria por normativa y debe incluirse siempre en el calendario?',
    opciones: [
      'La desparasitación mensual.',
      'La vacuna contra la fiebre aftosa.',
      'El suministro de vitaminas trimestrales.',
      'El baño garrapaticida semanal.',
    ],
    correcta: 'La vacuna contra la fiebre aftosa.',
  },
  {
    id: 'q_c2',
    texto: '¿Por qué es importante respetar los períodos de retiro en el calendario sanitario?',
    opciones: [
      'Para ahorrar dinero en medicamentos.',
      'Para evitar residuos de medicamentos en la carne que afecten la salud del consumidor.',
      'Porque los animales crecen más rápido sin medicamentos.',
      'Para cumplir con el horario de la finca.',
    ],
    correcta: 'Para evitar residuos de medicamentos en la carne que afecten la salud del consumidor.',
  },
]
```

### API

```ts
useCuestionarioZ2M3(yaCompletado?: boolean)
→ {
    preguntas,    // PREGUNTAS[]
    respuestas,   // Record<string, string> — qId → opción | ''
    completado,   // todas respondidas → habilita "Ver resultados"
    enviado,      // true tras "Ver resultados" → habilita Siguiente
    puntaje,      // 0–5
    xpGanado,     // 10 + puntaje * 2
    responder,    // (qId, opcion) => void — no-op si enviado
    enviar,       // () => void — no-op si !completado || enviado
  }
```

Si `yaCompletado = true`: `enviado = true`, `completado = true`, `respuestas` = todas correctas, `puntaje = 5`, `xpGanado = 20`.

---

## Layout de `Momento3Conceptual` (Zona 2)

```tsx
<ZonaLayout zonaId="zona2" momentoActual="m3"
  puedeAvanzar={enviado}
  onAnterior={() => navigate('/aprendiz/zona2/m2')}
  onSiguiente={() => navigate('/aprendiz/zona2/m4')}
>
  <div className="space-y-4">

    {/* Banner azul */}
    <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
      badge "RAP 2 — Planeación"
      h1 "CONCEPTOS: PRESUPUESTO Y CALENDARIO SANITARIO"
      p "Antes de planificar, necesitás dominar
         las dos herramientas clave de El Porvenir."
    </div>

    {/* Grid quiz + videos (misma estructura que M3 Zona 1) */}
    <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">

      {/* Quiz — mismo patrón que M3 Zona 1 con colores azul */}
      <div className="card p-6 space-y-6">
        progreso, 5 preguntas con opciones, botón "Ver resultados →", panel resultado
      </div>

      {/* Videos de apoyo */}
      <div className="space-y-4">
        <h3>📹 Videos de apoyo</h3>
        <VideoPlayer zonaId="zona2" momento="m3" numero={1}
          titulo="Tutorial: presupuesto en 5 pasos" />
        <VideoPlayer zonaId="zona2" momento="m3" numero={2}
          titulo="Calendario sanitario anual" />
      </div>
    </div>
  </div>

  {/* Chigui — solo desktop, fixed */}
  <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
    <Chigui zonaId="zona2" momentoId="m3" contexto="bienvenida" minimizable />
  </div>
</ZonaLayout>
```

### Estados de los botones de opción

Idénticos a M3 Zona 1: antes de enviar (gris/azul seleccionada), después de enviar (verde ✓ correcto, rojo ✗ elegida incorrecta, gris opaco el resto). Botones `disabled={enviado}`.

### Mensaje de resultado según puntaje

- 5/5: "¡Perfecto! Estás listo para armar el plan de El Porvenir."
- ≥3/5: "¡Bien! Repasá los videos si querés reforzar."
- <3/5: "Mirá los videos de apoyo antes de continuar."

---

## Completado y XP

```ts
const yaCompletado = progreso?.zonas?.zona2?.momentosCompletados?.includes('m3') ?? false

useEffect(() => {
  if (enviado && !registrado.current && !yaCompletado) {
    registrado.current = true
    agregarXP({ cantidad: xpGanado, motivo: `Presupuesto y calendario: ${puntaje}/5` })
    completarMomento('zona2', 'm3')
  }
}, [enviado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])
```
