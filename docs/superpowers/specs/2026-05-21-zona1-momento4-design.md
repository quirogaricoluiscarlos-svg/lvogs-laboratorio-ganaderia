# Zona 1 — Momento 4: Procedimental ("Inventario de El Porvenir")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M4 de Zona 1. M5–M7 se especifican en docs separados.

---

## Contexto

M4 "Procedimental" es el momento de aplicación práctica: el aprendiz usa lo aprendido en M2 (conoció los animales) y M3 (aprendió a clasificarlos) para construir un inventario completo de El Porvenir. La actividad es una tabla con 7 categorías ganaderas y un stepper por fila; el aprendiz ingresa cuántos animales hay en cada categoría. Los conteos se validan contra los 11 bovinos reales de la finca.

**XP variable:** +25 si lo resuelve al primer intento, +15 si necesita correcciones.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona1/hooks/useInventarioM4.ts` |
| Crear | `frontend/src/pages/zona1/Momento4Procedimental.tsx` |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` — reemplazar `MomentoStub num={4}` |

Sin cambios en tipos, contextos ni `Chigui.tsx` (los 4 diálogos de `zona1.m4` ya existen).

---

## Hook `useInventarioM4`

### Datos internos

```ts
// Inventario correcto — 11 bovinos de El Porvenir (establecidos en M2)
const INVENTARIO_CORRECTO: Record<string, number> = {
  vaca_parida:     2,   // b1, b2
  vaca_horra:      2,   // b9, b10
  novilla_vientre: 1,   // b4
  toro:            1,   // b8
  novillo_ceba:    3,   // b5, b6, b7
  ternero:         1,   // b3
  ternera:         1,   // b11
}  // suma: 11

// Categorías con etiqueta y descripción orientativa
export const CATEGORIAS = [
  { id: 'vaca_parida',     label: 'Vaca parida',       hint: 'Hembra adulta con ternero al pie, lactando' },
  { id: 'vaca_horra',      label: 'Vaca horra',        hint: 'Hembra adulta sin ternero, no lactando' },
  { id: 'novilla_vientre', label: 'Novilla de vientre', hint: 'Hembra joven, sin primer parto' },
  { id: 'toro',            label: 'Toro',              hint: 'Macho reproductor entero' },
  { id: 'novillo_ceba',    label: 'Novillo de ceba',   hint: 'Macho joven destinado a ceba' },
  { id: 'ternero',         label: 'Ternero',           hint: 'Cría macho menor de 1 año' },
  { id: 'ternera',         label: 'Ternera',           hint: 'Cría hembra menor de 1 año' },
] as const
```

### Estado interno

```ts
conteos:       Record<string, number>   // catId → cantidad ingresada (inicia en 0)
errores:       Record<string, boolean>  // catId → tiene error (solo post-verificación)
errorTotal:    boolean                  // true si suma ≠ 11 (solo post-verificación)
completado:    boolean                  // true cuando todos correctos
xpGanado:      number                  // 0 antes de completar; 25 o 15 al completar
primerIntento: useRef(true)            // false después del primer submit
```

### API pública

```ts
useInventarioM4(yaCompletado?: boolean)
→ {
    categorias,      // CATEGORIAS[]
    conteos,         // Record<string, number>
    errores,         // Record<string, boolean> — vacío antes de verificar
    errorTotal,      // boolean
    totalIngresado,  // suma de todos los conteos
    completado,
    xpGanado,        // 0 antes; 25 primer intento correcto; 15 intentos posteriores
    incrementar,     // (catId: string) => void
    decrementar,     // (catId: string) => void — no baja de 0
    verificar,       // () => void
  }
```

### Lógica de `verificar()`

```ts
const verificar = () => {
  const total = Object.values(conteos).reduce((s, n) => s + n, 0)
  const nuevoErrorTotal = total !== 11
  const nuevosErrores: Record<string, boolean> = {}
  let todoOk = !nuevoErrorTotal

  CATEGORIAS.forEach(({ id }) => {
    const err = conteos[id] !== INVENTARIO_CORRECTO[id]
    nuevosErrores[id] = err
    if (err) todoOk = false
  })

  setErrorTotal(nuevoErrorTotal)
  setErrores(nuevosErrores)

  if (todoOk) {
    setXpGanado(primerIntento.current ? 25 : 15)
    setCompletado(true)
  }
  primerIntento.current = false
}
```

### Inicialización con `yaCompletado = true`

```ts
conteos    = { ...INVENTARIO_CORRECTO }
completado = true
xpGanado   = 15   // no sabemos si fue primer intento — conservador
errores    = {} (vacío)
errorTotal = false
```

---

## Layout de `Momento4Procedimental`

```tsx
<ZonaLayout
  zonaId="zona1" momentoActual="m4"
  puedeAvanzar={completado}
  onAnterior={() => navigate('/aprendiz/zona1/m3')}
  onSiguiente={() => navigate('/aprendiz/zona1/m5')}
>
  <div className="space-y-6">

    {/* Bloque 1: Banner + Animación demo */}
    <div className="space-y-4">
      <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
        badge "RAP 1 — Diagnóstico"
        h1 "PROCEDIMENTAL: INVENTARIO DE EL PORVENIR"
        p "Contá los animales de la finca por categoría.
           Usá lo que aprendiste en los momentos anteriores."
      </div>
      <VideoPlayer zonaId="zona1" momento="m4" numero={1} tipo="animacion"
        titulo="Demo: cómo completar el inventario"
        descripcion="Screencapture del proceso de inventario" />
    </div>

    {/* Bloque 2: Tabla de inventario */}
    <div className="card p-6 space-y-4">

      {/* Header con total */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-800">Inventario de El Porvenir</h2>
        <span className={`text-sm font-semibold ${
          totalIngresado > 11 ? 'text-lvogs-rojo' : 'text-lvogs-gris'
        }`}>
          Total: {totalIngresado} / 11
        </span>
      </div>

      {/* Filas de categorías */}
      {categorias.map(cat => {
        const tieneError   = errores[cat.id]
        const yaVerificado = Object.keys(errores).length > 0 || completado
        const esCorrecta   = yaVerificado && !tieneError
        return (
          <div key={cat.id} className={`flex items-center gap-4 p-3 rounded-xl border-2
            transition-colors ${
              tieneError  ? 'border-lvogs-rojo bg-lvogs-rojo-claro'
            : esCorrecta ? 'border-sena-verde bg-sena-verde-claro'
            : 'border-gray-100 bg-white'
          }`}>
            {/* Label + hint */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{cat.label}</p>
              <p className="text-xs text-lvogs-gris">{cat.hint}</p>
            </div>
            {/* Stepper */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => decrementar(cat.id)} disabled={completado}
                className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center
                           justify-center text-gray-500 hover:border-sena-verde
                           disabled:opacity-40 disabled:cursor-default">−</button>
              <span className="w-8 text-center font-semibold text-gray-800">
                {conteos[cat.id]}
              </span>
              <button onClick={() => incrementar(cat.id)} disabled={completado}
                className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center
                           justify-center text-gray-500 hover:border-sena-verde
                           disabled:opacity-40 disabled:cursor-default">+</button>
            </div>
            {/* Indicador */}
            {tieneError  && <span className="text-xs text-lvogs-rojo font-medium flex-shrink-0">✗</span>}
            {esCorrecta  && <span className="text-xs text-sena-verde font-medium flex-shrink-0">✓</span>}
          </div>
        )
      })}

      {/* Error de total */}
      {errorTotal && (
        <div className="bg-yellow-50 border border-yellow-300 rounded-xl px-4 py-2.5 text-sm text-yellow-800">
          El inventario debe sumar 11 animales (hay {totalIngresado} actualmente).
        </div>
      )}

      {/* Botón verificar */}
      {!completado && (
        <button onClick={verificar} disabled={totalIngresado === 0}
          className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed">
          Verificar inventario →
        </button>
      )}

      {/* Panel resultado */}
      {completado && (
        <div className="rounded-xl border-2 border-sena-verde bg-sena-verde-claro p-4">
          <p className="font-semibold text-gray-800 mb-0.5">
            ✓ Inventario correcto — +{xpGanado} XP
          </p>
          {xpGanado === 25 && (
            <p className="text-sm text-sena-verde">¡Primer intento perfecto!</p>
          )}
        </div>
      )}
    </div>
  </div>

  {/* Chigui */}
  <Chigui zonaId="zona1" momentoId="m4"
    contexto={completado ? 'juego_bien'
      : Object.values(errores).some(Boolean) ? 'animales_faltantes'
      : 'simulador_inicio'}
    minimizable />
</ZonaLayout>
```

---

## Completado y XP

```ts
useEffect(() => {
  if (completado && !registrado.current && !yaCompletado) {
    registrado.current = true
    guardarDecisionNarrativa('m4', JSON.stringify(conteos))
    agregarXP({ cantidad: xpGanado, motivo: 'Inventario de El Porvenir completado' })
    completarMomento('zona1', 'm4')
  }
}, [completado, yaCompletado, conteos, xpGanado,
    guardarDecisionNarrativa, agregarXP, completarMomento])
```

`guardarDecisionNarrativa('m4', ...)` persiste los conteos para uso en M6 (Evidencia) cuando se construya el Plan Integral de Diagnóstico.
