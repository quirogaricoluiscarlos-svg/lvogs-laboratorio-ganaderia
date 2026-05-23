# Zona 1 — Momento 5: Decisiones ("Criterio Técnico en El Porvenir")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M5 de Zona 1.

---

## Contexto

M5 "Decisiones" presenta 2 escenarios secuenciales donde el aprendiz debe elegir la opción técnicamente correcta. Las opciones incorrectas reciben feedback de Chigui y obligan a reintentar. El XP disminuye con cada intento fallido. No hay avance hasta acertar.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona1/hooks/useDecisionesM5.ts` |
| Crear | `frontend/src/pages/zona1/Momento5Decisiones.tsx` |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` — reemplazar `MomentoStub num={5}` |

Sin cambios en tipos, contextos ni `Chigui.tsx` (los diálogos de `zona1.m5` ya existen).

---

## Hook `useDecisionesM5`

### Escenarios (constante interna)

```ts
interface OpcionEscenario {
  id:         string
  texto:      string
  esCorrecta: boolean
}

interface Escenario {
  id:              string
  titulo:          string
  contexto:        string
  opciones:        OpcionEscenario[]
  chigiuCorrecto:  string
  chigiuError:     string
}

const ESCENARIOS: Escenario[] = [
  {
    id:       'e1',
    titulo:   'Discrepancia en el conteo',
    contexto: 'El peón registró 10 animales ayer, pero vos contaste 11 hoy. Don Esteban necesita un número confiable para el reporte. ¿Qué hacés?',
    opciones: [
      { id: 'e1_a', texto: 'Repito el conteo completo con el peón para confirmar la cifra exacta.', esCorrecta: true  },
      { id: 'e1_b', texto: 'Promedio los dos registros y anoto el número que me parezca más razonable.', esCorrecta: false },
      { id: 'e1_c', texto: 'Asumo el dato del peón y registro 10 — él estuvo más cerca del animal.', esCorrecta: false },
    ],
    chigiuCorrecto: 'decision1_a',
    chigiuError:    'decision1_c',
  },
  {
    id:       'e2',
    titulo:   'Recursos limitados',
    contexto: 'El presupuesto de El Porvenir alcanza para solucionar un solo problema esta semana. ¿Cuál priorizás primero?',
    opciones: [
      { id: 'e2_a', texto: 'El acceso al agua y la alimentación del hato.',         esCorrecta: true  },
      { id: 'e2_b', texto: 'Las reparaciones de cercas y corrales deteriorados.',   esCorrecta: false },
      { id: 'e2_c', texto: 'La compra de medicamentos preventivos para el hato.',   esCorrecta: false },
    ],
    chigiuCorrecto: 'prioridad_agua',
    chigiuError:    'animales_faltantes',
  },
]
```

### XP decreciente

```ts
const calcularXP = (intento: number): number =>
  intento === 1 ? 20 : intento === 2 ? 10 : 5
```

### Estado interno

```ts
escenarioIdx:    number                           // 0 o 1
intentos:        number                           // intentos en el escenario actual (inicia en 1)
opcionElegida:   string | null
feedback:        'correcto' | 'incorrecto' | null
xpPorEscenario:  [number, number]                 // XP ganado por escenario (0 hasta resolver)
completado:      boolean
```

### API pública

```ts
useDecisionesM5(yaCompletado?: boolean)
→ {
    escenario,        // ESCENARIOS[escenarioIdx]
    escenarioIdx,     // 0 o 1
    totalEscenarios,  // 2 (constante)
    opcionElegida,
    feedback,
    xpTotal,          // xpPorEscenario[0] + xpPorEscenario[1]
    completado,
    elegir,           // (opcionId: string) => void
    continuar,        // () => void
    reintentar,       // () => void — limpia feedback y opcionElegida para nuevo intento
  }
```

### Lógica de `elegir(opcionId)`

```ts
const elegir = (opcionId: string) => {
  if (feedback === 'correcto' || completado) return
  const opcion = ESCENARIOS[escenarioIdx].opciones.find(o => o.id === opcionId)
  if (!opcion) return
  setOpcionElegida(opcionId)
  if (opcion.esCorrecta) {
    const xp = calcularXP(intentos)
    setXpPorEscenario(prev => {
      const next: [number, number] = [...prev] as [number, number]
      next[escenarioIdx] = xp
      return next
    })
    setFeedback('correcto')
  } else {
    setIntentos(prev => prev + 1)
    setFeedback('incorrecto')
  }
}
```

### Lógica de `continuar()`

```ts
const continuar = () => {
  if (feedback !== 'correcto') return
  if (escenarioIdx === 0) {
    setEscenarioIdx(1)
    setIntentos(1)
    setFeedback(null)
    setOpcionElegida(null)
  } else {
    setCompletado(true)
  }
}
```

### Inicialización con `yaCompletado = true`

```ts
xpPorEscenario = [20, 20]   // máximo conservador
completado     = true
feedback       = 'correcto'
escenarioIdx   = 1
```

---

## Layout de `Momento5Decisiones`

```tsx
<ZonaLayout
  zonaId="zona1" momentoActual="m5"
  puedeAvanzar={completado}
  onAnterior={() => navigate('/aprendiz/zona1/m4')}
  onSiguiente={() => navigate('/aprendiz/zona1/m6')}
>
  <div className="max-w-2xl mx-auto space-y-6">

    {/* Banner */}
    <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
      badge "RAP 1 — Diagnóstico"
      h1 "DECISIONES: CRITERIO TÉCNICO EN EL PORVENIR"
      p "Cada decisión en el diagnóstico tiene consecuencias.
         Elegí con criterio técnico."
    </div>

    {/* Progreso */}
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>Escenario {escenarioIdx + 1} de {totalEscenarios}</span>
        <span>{xpTotal} XP acumulados</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full">
        <div className="h-1.5 bg-sena-verde rounded-full transition-all duration-500"
          style={{ width: `${((escenarioIdx + (completado ? 1 : 0)) / totalEscenarios) * 100}%` }} />
      </div>
    </div>

    {/* Card del escenario */}
    {!completado && (
      <div className="card p-6 space-y-5">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg mb-2">
            📋 {escenario.titulo}
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm">{escenario.contexto}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-lvogs-gris uppercase mb-3">¿Qué hacés?</p>
          <div className="space-y-2">
            {escenario.opciones.map(op => {
              const elegida     = opcionElegida === op.id
              const deshabilitada = feedback !== null && !elegida
              let estilo = 'border-gray-200 bg-white hover:border-sena-verde hover:bg-sena-verde-claro'
              if (feedback === 'incorrecto' && elegida) estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
              if (feedback === 'correcto'   && elegida) estilo = 'border-sena-verde bg-sena-verde-claro cursor-default'
              if (deshabilitada) estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
              return (
                <button key={op.id}
                  onClick={() => elegir(op.id)}
                  disabled={feedback !== null}
                  className={`w-full text-left text-sm border-2 rounded-xl px-4 py-3
                              transition-all duration-150 ${estilo}`}>
                  {op.texto}
                </button>
              )
            })}
          </div>
        </div>

        {/* Feedback */}
        {feedback === 'incorrecto' && (
          <div className="space-y-3">
            <p className="text-sm text-lvogs-rojo">
              Esa no es la mejor opción técnica. Revisá el criterio y volvé a intentarlo.
            </p>
            <button
              onClick={reintentar}
              className="btn-secondary w-full">
              Intentar de nuevo
            </button>
          </div>
        )}

        {feedback === 'correcto' && (
          <div className="space-y-3">
            <p className="text-sm text-sena-verde font-medium">
              ✓ +{xpPorEscenario[escenarioIdx]} XP — Buen criterio técnico
            </p>
            <button onClick={continuar} className="btn-primary w-full">
              {escenarioIdx === 0 ? 'Siguiente escenario →' : 'Ver resultado final →'}
            </button>
          </div>
        )}
      </div>
    )}

    {/* Panel final */}
    {completado && (
      <div className="card p-6 text-center space-y-2">
        <p className="text-lg font-semibold text-gray-800">
          ✓ Decisiones completadas
        </p>
        <p className="text-sm text-lvogs-gris">
          Total: {xpTotal} XP — Presioná Siguiente para continuar.
        </p>
      </div>
    )}
  </div>

  {/* Chigui — usa escenario.chigiuCorrecto/chigiuError del objeto retornado por el hook */}
  <Chigui zonaId="zona1" momentoId="m5"
    contexto={
      feedback === 'correcto'   ? escenario.chigiuCorrecto
    : feedback === 'incorrecto' ? escenario.chigiuError
    : 'decision1_a'
    }
    minimizable />
</ZonaLayout>
```

---

## Completado y XP

```ts
// yaCompletado derivado igual que M1–M4
const yaCompletado = progreso?.zonas?.zona1?.momentosCompletados?.includes('m5') ?? false

useEffect(() => {
  if (completado && !registrado.current && !yaCompletado) {
    registrado.current = true
    agregarXP({ cantidad: xpTotal, motivo: `Decisiones técnicas: ${xpTotal} XP` })
    completarMomento('zona1', 'm5')
  }
}, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])
```

Sin `guardarDecisionNarrativa` — M5 no produce datos que consuma M6.
