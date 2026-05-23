# Zona 2 — Momento 2: Contextualización ("Los 4 Ejes de la Planeación Ganadera")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M2 de Zona 2.

---

## Contexto

M2 "Contextualización" de Zona 2 presenta los 4 ejes de gestión ganadera (Sanidad, Alimentación, Reproducción, Comercialización) mediante la animación del círculo de 4 segmentos. El cuestionario de 4 preguntas (una por eje) requiere todas correctas para avanzar. XP variable: 10 + correctas × 2 (máx +18).

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona2/hooks/useCuestionarioZ2M2.ts` |
| Crear | `frontend/src/pages/zona2/Momento2Contextualizacion.tsx` |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` — reemplazar `MomentoStub num={2}` |

---

## Hook `useCuestionarioZ2M2`

### Preguntas (constante interna)

```ts
interface PreguntaEje {
  id:       string
  eje:      string
  emoji:    string
  texto:    string
  opciones: string[]
  correcta: string
}

const PREGUNTAS: PreguntaEje[] = [
  {
    id: 'q_sanidad', eje: 'Sanidad', emoji: '🏥',
    texto: '¿Cuál es el objetivo principal del eje Sanidad en un plan ganadero?',
    opciones: [
      'Prevenir enfermedades y mantener el hato sano mediante vacunaciones y controles periódicos.',
      'Aumentar la producción de leche y carne en el menor tiempo posible.',
      'Gestionar la venta de animales en el mejor momento del mercado.',
      'Controlar el ciclo reproductivo del hato.',
    ],
    correcta: 'Prevenir enfermedades y mantener el hato sano mediante vacunaciones y controles periódicos.',
  },
  {
    id: 'q_alim', eje: 'Alimentación', emoji: '🌿',
    texto: '¿Qué planifica el eje Alimentación?',
    opciones: [
      'La frecuencia de vacunación anual del hato.',
      'El manejo de pasturas, suplementación y acceso al agua para garantizar la nutrición del hato.',
      'El registro de nacimientos y muertes del hato.',
      'Los canales de comercialización de la producción.',
    ],
    correcta: 'El manejo de pasturas, suplementación y acceso al agua para garantizar la nutrición del hato.',
  },
  {
    id: 'q_repro', eje: 'Reproducción', emoji: '🐄',
    texto: '¿Cuál es el indicador clave del eje Reproducción?',
    opciones: [
      'El precio de venta de los animales por kilogramo.',
      'La tasa de mortalidad del hato.',
      'El porcentaje de natalidad y el intervalo entre partos.',
      'La cantidad de suplemento alimenticio consumido.',
    ],
    correcta: 'El porcentaje de natalidad y el intervalo entre partos.',
  },
  {
    id: 'q_comerc', eje: 'Comercialización', emoji: '💰',
    texto: '¿Qué ayuda a decidir el eje Comercialización?',
    opciones: [
      'Cuándo y cómo vender la producción para maximizar el ingreso de la finca.',
      'Qué vacunas aplicar en cada etapa del año.',
      'Cuánto pasto sembrar por potrero.',
      'Cuál es la condición corporal ideal del hato.',
    ],
    correcta: 'Cuándo y cómo vender la producción para maximizar el ingreso de la finca.',
  },
]
```

### Estado interno

```ts
respuestas: Record<string, string>                           // qId → opción | ''
feedback:   Record<string, 'correcto' | 'incorrecto' | 'pendiente'>
completado: boolean
```

Inicialización:
- `respuestas`: todas `''`
- `feedback`: todas `'pendiente'`
- `completado`: false

Si `yaCompletado = true`: `feedback` = todas `'correcto'`, `completado = true`.

### Derivados

```ts
const puntaje  = Object.values(feedback).filter(f => f === 'correcto').length
const xpGanado = 10 + puntaje * 2

// Todas las preguntas no-correctas tienen una respuesta seleccionada → se puede verificar
const canVerify = !completado &&
  PREGUNTAS.every(p => feedback[p.id] === 'correcto' || respuestas[p.id] !== '')
```

### API pública

```ts
useCuestionarioZ2M2(yaCompletado?: boolean)
→ {
    preguntas,    // PREGUNTAS[]
    respuestas,
    feedback,
    completado,
    canVerify,
    puntaje,
    xpGanado,
    responder,    // (qId: string, opcion: string) => void
    verificar,    // () => void
  }
```

### `responder(qId, opcion)`

```ts
if (feedback[qId] === 'correcto') return  // bloqueada — no se cambia
setRespuestas(prev => ({ ...prev, [qId]: opcion }))
setFeedback(prev => ({ ...prev, [qId]: 'pendiente' }))
```

### `verificar()`

```ts
const nuevoFeedback = { ...feedback }
PREGUNTAS.forEach(p => {
  if (nuevoFeedback[p.id] === 'correcto') return  // ya correcta, no tocar
  nuevoFeedback[p.id] = respuestas[p.id] === p.correcta ? 'correcto' : 'incorrecto'
})
setFeedback(nuevoFeedback)
if (Object.values(nuevoFeedback).every(f => f === 'correcto')) setCompletado(true)
```

---

## Layout de `Momento2Contextualizacion` (Zona 2)

```tsx
<ZonaLayout zonaId="zona2" momentoActual="m2"
  puedeAvanzar={completado}
  onAnterior={() => navigate('/aprendiz/zona2/m1')}
  onSiguiente={() => navigate('/aprendiz/zona2/m3')}
>
  <div className="space-y-6">

    {/* Bloque 1: Banner + Animación */}
    <div className="space-y-4">
      <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
        badge "RAP 2 — Planeación"
        h1 "CONTEXTO: LOS 4 EJES DE LA PLANEACIÓN GANADERA"
        p "Toda planeación exitosa cubre 4 dimensiones clave.
           Comprendelas antes de armar el plan de El Porvenir."
      </div>
      <VideoPlayer zonaId="zona2" momento="m2" numero={1} tipo="animacion"
        titulo="Los 4 ejes de gestión ganadera"
        descripcion="Sanidad · Alimentación · Reproducción · Comercialización" />
    </div>

    {/* Bloque 2: Quiz */}
    <div className="card p-6 space-y-6">

      {/* Barra de progreso */}
      <div className="flex items-center justify-between">
        <h2>¿Qué planifica cada eje?</h2>
        <span className="text-sm font-semibold text-lvogs-azul">{puntaje} / 4 correctas</span>
      </div>

      {/* Preguntas */}
      {preguntas.map((p, idx) => (
        <div key={p.id} className={idx > 0 ? 'border-t border-gray-100 pt-6' : ''}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{p.emoji}</span>
            <span className="badge badge-azul">{p.eje}</span>
          </div>
          <p className="font-semibold text-gray-800 mb-3">{p.texto}</p>
          <div className="space-y-2">
            {p.opciones.map(op => {
              const elegida    = respuestas[p.id] === op
              const fb         = feedback[p.id]
              let estilo = 'border-gray-200 bg-white hover:border-lvogs-azul hover:bg-lvogs-azul-claro'
              if (fb === 'correcto' && op === p.correcta) estilo = 'border-lvogs-azul bg-lvogs-azul-claro cursor-default'
              else if (fb === 'incorrecto' && elegida)    estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
              else if (fb === 'pendiente' && elegida)     estilo = 'border-lvogs-azul bg-lvogs-azul-claro'
              else if (fb === 'correcto')                  estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
              return (
                <button key={op}
                  onClick={() => responder(p.id, op)}
                  disabled={fb === 'correcto'}
                  className={`w-full text-left text-sm border-2 rounded-xl px-4 py-2.5
                              transition-all duration-150 flex items-center justify-between
                              ${estilo}`}>
                  <span>{op}</span>
                  {fb === 'correcto' && op === p.correcta && <span className="text-lvogs-azul font-bold flex-shrink-0 ml-2">✓</span>}
                  {fb === 'incorrecto' && elegida && <span className="text-lvogs-rojo font-bold flex-shrink-0 ml-2">✗</span>}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* Botón verificar */}
      {canVerify && (
        <button onClick={verificar} className="btn-primary w-full">
          Verificar →
        </button>
      )}

      {/* Panel completado */}
      {completado && (
        <div className="rounded-xl border-2 border-lvogs-azul bg-lvogs-azul-claro p-4">
          <p className="font-semibold text-gray-800">
            +{xpGanado} XP — ¡Bien! Ya entendés los ejes de la planeación.
          </p>
        </div>
      )}
    </div>
  </div>

  {/* Chigui — desktop, usa fallback de zona2 */}
  <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
    <Chigui zonaId="zona2" momentoId="m2" contexto="bienvenida" minimizable />
  </div>
</ZonaLayout>
```

**Nota:** Chigui usa `contexto="bienvenida"` como fallback (zona2.m2 no tiene diálogos propios). Puede mejorarse en una iteración futura agregando diálogos en Chigui.tsx.

---

## Completado y XP

```ts
const yaCompletado = progreso?.zonas?.zona2?.momentosCompletados?.includes('m2') ?? false

useEffect(() => {
  if (completado && !registrado.current && !yaCompletado) {
    registrado.current = true
    agregarXP({ cantidad: xpGanado, motivo: `Ejes de planeación: ${puntaje}/4` })
    completarMomento('zona2', 'm2')
  }
}, [completado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])
```
