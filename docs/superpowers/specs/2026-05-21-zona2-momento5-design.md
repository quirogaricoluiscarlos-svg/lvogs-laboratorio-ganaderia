# Zona 2 — Momento 5: Decisiones ("Criterio Técnico en Planeación")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M5 de Zona 2.

---

## Contexto

M5 "Decisiones" de Zona 2 tiene 3 escenarios secuenciales sobre planeación ganadera (alimentación, déficit presupuestal, comercialización). Mismo patrón que M5 Zona 1: retries hasta acertar, XP decreciente (20/10/5). Máximo 60 XP.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona2/hooks/useDecisionesZ2M5.ts` |
| Crear | `frontend/src/pages/zona2/Momento5Decisiones.tsx` |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` — reemplazar `MomentoStub num={5}` |

---

## Hook `useDecisionesZ2M5`

### Escenarios (constante interna)

```ts
const ESCENARIOS = [
  {
    id: 'e1', titulo: 'Alimentación sostenible',
    contexto: 'El hato necesita más alimento pero el presupuesto es ajustado. ¿Cuál es la mejor estrategia a largo plazo?',
    opciones: [
      { id: 'e1_a', texto: 'Comprar concentrado comercial todos los meses.', esCorrecta: false },
      { id: 'e1_b', texto: 'Sembrar pasto de corte — requiere inversión inicial pero reduce costos desde el mes 2.', esCorrecta: true },
      { id: 'e1_c', texto: 'Reducir el número de animales para bajar los costos de alimentación.', esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
  {
    id: 'e2', titulo: 'Déficit presupuestal',
    contexto: 'El presupuesto del mes muestra un déficit de $500.000. Don Esteban necesita una decisión rápida.',
    opciones: [
      { id: 'e2_a', texto: 'Pedir un préstamo de corto plazo para cubrir el déficit.', esCorrecta: false },
      { id: 'e2_b', texto: 'Revisar los egresos y recortar lo no esencial (mantenimiento puede esperar).', esCorrecta: true },
      { id: 'e2_c', texto: 'Vender un novillo de inmediato aunque no esté en peso óptimo.', esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
  {
    id: 'e3', titulo: 'Timing de comercialización',
    contexto: 'Los novillos están listos pero el precio del mercado está bajo hoy. ¿Qué hacés?',
    opciones: [
      { id: 'e3_a', texto: 'Venderlos ahora para recuperar la inversión lo antes posible.', esCorrecta: false },
      { id: 'e3_b', texto: 'Esperar 3-4 semanas monitoreando el mercado — el costo de mantenerlos es menor que la pérdida por precio bajo.', esCorrecta: true },
      { id: 'e3_c', texto: 'Sacrificarlos para venta directa sin intermediario.', esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
]

const calcularXP = (intento: number): number =>
  intento === 1 ? 20 : intento === 2 ? 10 : 5
```

**Nota:** todos los Chigui usan `alza_sostenible` (único diálogo disponible en `zona2.m5`). En la práctica se muestra el mismo texto de Chigui para correcto e incorrecto — aceptable dado que el diálogo es una felicitación general de planeación sostenible.

### API

Idéntica a `useDecisionesM5` de Zona 1 con `totalEscenarios = 3`:

```ts
useDecisionesZ2M5(yaCompletado?: boolean)
→ {
    escenario,        // escenario actual
    escenarioIdx,     // 0, 1, o 2
    totalEscenarios,  // 3
    opcionElegida,
    feedback,
    xpTotal,
    xpPorEscenario,   // [number, number, number]
    completado,
    elegir,
    continuar,
    reintentar,
  }
```

Si `yaCompletado = true`: `xpPorEscenario = [20, 20, 20]`, `escenarioIdx = 2`, `completado = true`, `feedback = 'correcto'`.

---

## Layout de `Momento5Decisiones` (Zona 2)

Idéntico a `Momento5Decisiones` de Zona 1 con:
- Colores azul (`from-lvogs-azul to-blue-800`) en el banner
- `badge "RAP 2 — Planeación"`
- `h1 "DECISIONES: CRITERIO TÉCNICO EN PLANEACIÓN"`
- Barra de progreso: "Escenario {idx+1} de {totalEscenarios(3)}"
- Botón: `escenarioIdx === 2 ? 'Ver resultado final →' : 'Siguiente escenario →'`
- `onAnterior → /aprendiz/zona2/m4`, `onSiguiente → /aprendiz/zona2/m6`
- Chigui: `contexto={escenario.chigiuCorrecto}` siempre (ambas ramas usan el mismo valor)

---

## Completado y XP

```ts
const yaCompletado = progreso?.zonas?.zona2?.momentosCompletados?.includes('m5') ?? false

useEffect(() => {
  if (completado && !registrado.current && !yaCompletado) {
    registrado.current = true
    agregarXP({ cantidad: xpTotal, motivo: `Decisiones de planeación: ${xpTotal} XP` })
    completarMomento('zona2', 'm5')
  }
}, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])
```
