# Zona 1 — Momento 2: Contextualización ("Contexto ODS")

**Fecha:** 2026-05-21  
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles  
**Alcance:** Solo M2 de Zona 1. M3–M7 se especifican en docs separados.

---

## Contexto

M2 "Contextualización" sigue inmediatamente a M1 "Activación". El aprendiz ya aceptó la misión con Don Esteban y eligió su perfil (observador/comunicador). M2 lo contextualiza dentro de los Objetivos de Desarrollo Sostenible que enmarcan el diagnóstico ganadero: ODS 2, 12 y 15. La actividad central es un matching de 3 ítems que verifica comprensión antes de avanzar a los momentos técnicos.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona1/hooks/useMatchingODS.ts` |
| Crear | `frontend/src/pages/zona1/Momento2Contextualizacion.tsx` |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` — reemplazar `MomentoStub num={2}` |

Sin cambios a tipos, contextos, Chigui ni VideoPlayer.

---

## Hook `useMatchingODS`

### Datos del matching (constantes internas)

```ts
const ODS_ITEMS = [
  { id: 'ods2',  emoji: '🌾', codigo: 'ODS 2',  nombre: 'Hambre Cero' },
  { id: 'ods12', emoji: '♻️', codigo: 'ODS 12', nombre: 'Producción y Consumo Responsables' },
  { id: 'ods15', emoji: '🌿', codigo: 'ODS 15', nombre: 'Vida de Ecosistemas Terrestres' },
]

const SITUACIONES = [
  { id: 'sit_ecosistemas', texto: 'Los potreros degradados y sin sombra de El Porvenir deterioran el suelo y la biodiversidad.' },
  { id: 'sit_alimentaria', texto: 'La baja producción de leche y carne de El Porvenir reduce el acceso a proteína animal en la región.' },
  { id: 'sit_insumos',     texto: 'El uso ineficiente de insumos y la sobrexplotación de potreros generan pérdidas económicas y daño ambiental.' },
]

const PARES_CORRECTOS: Record<string, string> = {
  ods2:  'sit_alimentaria',
  ods12: 'sit_insumos',
  ods15: 'sit_ecosistemas',
}
```

Las `SITUACIONES` están en orden mezclado deliberadamente (no coincide con el orden de `ODS_ITEMS`).

### Tipos internos

```ts
type FeedbackItem = 'pendiente' | 'correcto' | 'incorrecto'
```

### Estado interno

```ts
pares:      Record<string, string | null>    // odsId → situacionId | null
feedback:   Record<string, FeedbackItem>     // odsId → resultado tras verificar
draggingId: string | null                    // odsId siendo arrastrado
completado: boolean
```

Valor inicial: `pares = { ods2: null, ods12: null, ods15: null }`, `feedback = { ods2: 'pendiente', ods12: 'pendiente', ods15: 'pendiente' }`.

### API pública

```ts
useMatchingODS()
→ {
    odsItems,         // ODS_ITEMS (para renderizar la columna de ODS)
    situaciones,      // SITUACIONES (para renderizar las drop zones)
    pares,
    feedback,
    draggingId,
    completado,
    todosPareados,    // pares sin null → habilita botón Verificar
    handleDragStart,  // (odsId: string) => void
    handleDrop,       // (situacionId: string) => void
    verificar,        // () => void
  }
```

### Lógica de `handleDrop(situacionId)`

1. Si `draggingId` es null, no hace nada.
2. Busca si otra ODS ya ocupa `situacionId`. Si existe, la desplaza: `pares[odsAnterior] = null` y su `feedback` vuelve a `'pendiente'`.
3. Si el ODS arrastrado ya tenía otra situación, esa situación queda libre.
4. Asigna `pares[draggingId] = situacionId`.
5. Limpia `draggingId`.

### Lógica de `verificar()`

- Para cada `odsId` en `pares`: si `pares[odsId] === PARES_CORRECTOS[odsId]` → `feedback[odsId] = 'correcto'`, si no → `feedback[odsId] = 'incorrecto'` y `pares[odsId] = null`.
- Si todos son `'correcto'` → `completado = true`.

### ODS draggables: qué aparece en columna izquierda

Un ODS aparece como draggable en la columna izquierda solo si **no está asignado** (`pares[odsId] === null`). Si está asignado, su slot izquierdo muestra un placeholder "asignado →". Si `feedback[odsId] === 'correcto'`, el ODS está bloqueado en la drop zone (no vuelve a la izquierda).

---

## Layout de Momento2Contextualizacion

Envuelto en `<ZonaLayout zonaId="zona1" momentoActual="m2" puedeAvanzar={completado} onAnterior={() => navigate('/aprendiz/zona1/m1')} onSiguiente={() => navigate('/aprendiz/zona1/m3')}>`.

Layout apilado (`space-y-6`), una columna.

### Bloque 1 — Banner + Animación

```
<div className="space-y-4">
  {/* Banner */}
  <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
    badge "RAP 1 — Diagnóstico"
    h1 "CONTEXTO: ¿POR QUÉ IMPORTA EL PORVENIR?"
    p "La ganadería sostenible no es solo producción — es seguridad alimentaria, uso responsable
       de recursos y cuidado del ecosistema. Tres ODS guían este diagnóstico."
  </div>

  {/* Animación ODS */}
  <VideoPlayer
    zonaId="zona1"
    momento="m2"
    numero={1}
    tipo="animacion"
    titulo="Los ODS y la ganadería sostenible"
    descripcion="Animación introductoria sobre ODS 2, 12 y 15"
  />
</div>
```

La animación no bloquea el matching — el aprendiz puede hacer scroll y empezar a trabajar sin haberla visto.

### Bloque 2 — Actividad matching

```
<div className="card p-6 space-y-4">
  {/* Header */}
  <div>
    <h2>Conecta cada ODS con su situación en El Porvenir</h2>
    <p className="text-sm text-lvogs-gris">
      Arrastrá cada ODS hacia la situación que mejor lo representa.
    </p>
  </div>

  {/* Grid matching — todo JSX inline, sin sub-componentes separados */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {/* Columna izquierda: ODS draggables */}
    <div className="space-y-3">
      <p className="text-xs font-semibold text-lvogs-gris uppercase">ODS</p>
      {odsItems.map(ods => (
        pares[ods.id] === null
          ? <div key={ods.id} draggable onDragStart={() => handleDragStart(ods.id)}
                 className={`... cursor-grab ${draggingId === ods.id ? 'opacity-50' : ''}`}>
              {ods.emoji} {ods.codigo} — {ods.nombre}
            </div>
          : <div key={ods.id} className="border-2 border-dashed border-gray-200 rounded-xl
                                          h-14 flex items-center justify-center text-xs
                                          text-gray-400">
              asignado →
            </div>
      ))}
    </div>

    {/* Columna derecha: drop zones */}
    <div className="space-y-3">
      <p className="text-xs font-semibold text-lvogs-gris uppercase">Situaciones</p>
      {situaciones.map(sit => {
        const odsEnEstaZona = odsItems.find(o => pares[o.id] === sit.id)
        const esCorrecta    = odsEnEstaZona && feedback[odsEnEstaZona.id] === 'correcto'
        return (
          <div key={sit.id}
               onDragOver={e => e.preventDefault()}
               onDrop={() => !esCorrecta && handleDrop(sit.id)}
               className={`rounded-xl border-2 p-3 min-h-16 transition-colors
                 ${!odsEnEstaZona ? 'border-dashed border-gray-300 bg-gray-50'
                   : esCorrecta   ? 'border-sena-verde bg-sena-verde-claro/40 cursor-default'
                                  : 'border-sena-verde-medio bg-sena-verde-claro/20'}`}>
            {odsEnEstaZona && (
              <div className="text-xs font-semibold text-sena-verde mb-1">
                {odsEnEstaZona.emoji} {odsEnEstaZona.codigo}{esCorrecta ? ' ✓' : ''}
              </div>
            )}
            <p className="text-sm text-gray-700">{sit.texto}</p>
          </div>
        )
      })}
    </div>
  </div>

  {/* Botón verificar */}
  {todosPareados && !completado && (
    <button onClick={verificar} className="btn-primary w-full">
      Verificar conexiones →
    </button>
  )}

  {/* Completado */}
  {completado && (
    <div className="text-center text-sm text-sena-verde font-medium">
      ✓ ¡Correcto! Ya entendés cómo conectan los ODS con la realidad de El Porvenir.
    </div>
  )}
</div>
```

### Estados visuales de los elementos

**ODS card (draggable):**
- Default: `bg-sena-verde-claro border-sena-verde-medio` + `cursor-grab`
- Al arrastrar (`draggingId === ods.id`): `opacity-50`

**Drop zone:**
- Vacía: `border-2 border-dashed border-gray-300 bg-gray-50`
- Con ODS asignado (pendiente): `border-2 border-sena-verde-medio bg-sena-verde-claro/20`
- Correcto: `border-2 border-sena-verde bg-sena-verde-claro/40` + badge ODS con `✓` + no acepta más drags
- Incorrecto: drop zone vuelve a vacía (el ODS regresa a la columna izquierda)

---

## Completado y XP

```ts
useEffect(() => {
  if (completado && !registrado.current) {
    registrado.current = true
    agregarXP({ cantidad: 15, motivo: 'Contexto ODS comprendido' })
    completarMomento('zona1', 'm2')
  }
}, [completado])
```

No hay `guardarDecisionNarrativa` — M2 no produce decisión narrativa.

---

## Chigui

```tsx
<div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
  <Chigui
    zonaId="zona1"
    momentoId="m2"
    contexto="ods"
    minimizable
  />
</div>
```

Usa el diálogo ya existente en `Chigui.tsx` (`zona1.m2.ods`): *"El diagnóstico no es solo contar animales — es entender el sistema completo. Cada dato que recojas hoy mejorará la finca mañana."*

---

## Comportamiento si M2 ya fue completado

Si al montar `completado` ya es `true` (desde `progreso.zonas.zona1.momentosCompletados` incluye `'m2'`): mostrar matching con todos los pares correctos visibles (bloqueados en verde) y botón "Siguiente" activo desde el primer render.

Para esto, `useMatchingODS` acepta un parámetro opcional `yaCompletado: boolean`. Si es `true`, inicializa el estado con `pares = PARES_CORRECTOS` y `completado = true`.

En `Momento2Contextualizacion`, este valor se obtiene del contexto:

```ts
const { progreso, agregarXP, completarMomento } = useProgreso()
const yaCompletado = progreso?.zonas?.zona1?.momentosCompletados?.includes('m2') ?? false
const { ..., completado } = useMatchingODS(yaCompletado)
```

---

## Comportamiento en móvil

Layout de columna única: banner + animación arriba, matching abajo. En móvil (`md:` breakpoint), las dos columnas del matching se apilan (ODS arriba, situaciones abajo). Chigui oculto (`hidden lg:block`).

**Nota sobre drag en móvil:** HTML5 drag-and-drop no funciona en iOS Safari. En dispositivos táctiles el matching queda inutilizable con esta implementación. Si se detecta uso en tablets, migrar el mecanismo de drag a `@dnd-kit/core` sin cambiar `useMatchingODS`.
