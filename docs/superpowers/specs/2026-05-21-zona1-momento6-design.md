# Zona 1 — Momento 6: Evidencia ("Diagnóstico de El Porvenir")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M6 de Zona 1.

---

## Contexto

M6 "Evidencia" es el entregable del diagnóstico. El aprendiz completa un formulario con 4 campos de texto obligatorios (infraestructura, recursos naturales, talento humano, conclusiones), mientras el inventario de M4 se muestra read-only como referencia. Al enviar, los datos se guardan en `decisionesNarrativas.m6` y se genera un card de resumen. +20 XP fijo.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona1/hooks/useEvidenciaM6.ts` |
| Crear | `frontend/src/pages/zona1/Momento6Evidencia.tsx` |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` — reemplazar `MomentoStub num={6}` |

Sin cambios en tipos, contextos ni `Chigui.tsx` (el diálogo `zona1.m6.evidencia_lista` ya existe).

---

## Hook `useEvidenciaM6`

El hook solo gestiona los 4 campos de texto y el estado de envío. El inventario de M4 se lee en el componente (no en el hook) desde `decisionesNarrativas.m4`.

### Estado y API

```ts
useEvidenciaM6(yaCompletado?: boolean)
→ {
    infraestructura,       // string
    recursosNaturales,     // string
    talentHumano,          // string
    conclusiones,          // string
    valido,                // todos los 4 campos trimmed !== ''
    enviado,               // true después de enviar
    setInfraestructura,    // (val: string) => void — no-op si enviado
    setRecursosNaturales,  // (val: string) => void — no-op si enviado
    setTalentHumano,       // (val: string) => void — no-op si enviado
    setConclusiones,       // (val: string) => void — no-op si enviado
    enviar,                // () => void — no-op si !valido || enviado
  }
```

### Inicialización con `yaCompletado = true`

```ts
infraestructura    = 'Diagnóstico completado.'
recursosNaturales  = 'Diagnóstico completado.'
talentHumano       = 'Diagnóstico completado.'
conclusiones       = 'Diagnóstico completado.'
enviado            = true
```

### `valido`

```ts
const valido =
  infraestructura.trim() !== '' &&
  recursosNaturales.trim() !== '' &&
  talentHumano.trim() !== '' &&
  conclusiones.trim() !== ''
```

### Setters con guard

Cada setter es un `useCallback` que retorna sin efecto si `enviado === true`:

```ts
const setInfraestructura = useCallback((val: string) => {
  if (enviado) return
  _setInfraestructura(val)
}, [enviado])
// idem para los otros 3
```

### `enviar()`

```ts
const enviar = useCallback(() => {
  if (!valido || enviado) return
  setEnviado(true)
}, [valido, enviado])
```

---

## Layout de `Momento6Evidencia`

```tsx
const yaCompletado = progreso?.zonas?.zona1?.momentosCompletados?.includes('m6') ?? false

// Inventario de M4 (puede ser null si M4 no fue completado)
const inventarioM4 = (() => {
  try { return JSON.parse(decisionesNarrativas.m4 ?? '{}') as Record<string, number> }
  catch { return null }
})()

const LABELS_CATEGORIAS: Record<string, string> = {
  vaca_parida:     'Vaca parida',
  vaca_horra:      'Vaca horra',
  novilla_vientre: 'Novilla de vientre',
  toro:            'Toro',
  novillo_ceba:    'Novillo de ceba',
  ternero:         'Ternero',
  ternera:         'Ternera',
}
```

```tsx
<ZonaLayout zonaId="zona1" momentoActual="m6"
  puedeAvanzar={enviado}
  onAnterior={() => navigate('/aprendiz/zona1/m5')}
  onSiguiente={() => navigate('/aprendiz/zona1/m7')}
>
  <div className="space-y-6">

    {/* Banner */}
    <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
      badge "RAP 1 — Diagnóstico"
      h1 "EVIDENCIA: DIAGNÓSTICO DE EL PORVENIR"
      p "Completá el formulario con tus observaciones.
         Este documento quedará en tu Plan Integral."
    </div>

    {/* Bloque 1: Inventario read-only */}
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2>📋 Inventario de animales</h2>
        <span className="badge badge-verde">M4 Completado</span>
      </div>
      {inventarioM4
        ? (
          <div className="space-y-1">
            {Object.entries(LABELS_CATEGORIAS).map(([id, label]) => (
              <div key={id} className="flex justify-between text-sm py-1 border-b border-gray-50">
                <span className="text-gray-700">{label}</span>
                <span className="font-semibold text-gray-800">{inventarioM4[id] ?? 0}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm py-1 font-semibold">
              <span>Total</span>
              <span>{Object.values(inventarioM4).reduce((s, n) => s + n, 0)}</span>
            </div>
          </div>
        )
        : <p className="text-sm text-lvogs-gris">Datos de inventario no disponibles.</p>
      }
    </div>

    {/* Bloque 2: Formulario */}
    <div className="card p-6 space-y-5">
      <h2>📝 Observaciones del diagnóstico</h2>

      {[
        { key: 'infraestructura',   label: 'Infraestructura observada',  rows: 3,
          placeholder: 'Describí el estado de cercas, corrales, bebederos y bodegas...', value: infraestructura,   setter: setInfraestructura },
        { key: 'recursosNaturales', label: 'Recursos naturales',         rows: 3,
          placeholder: 'Describí el estado del pasto, acceso al agua y condición del suelo...', value: recursosNaturales,  setter: setRecursosNaturales },
        { key: 'talentHumano',      label: 'Talento humano',             rows: 2,
          placeholder: 'Describí el personal disponible y sus responsabilidades en la finca...', value: talentHumano,      setter: setTalentHumano },
        { key: 'conclusiones',      label: 'Conclusiones del diagnóstico', rows: 4,
          placeholder: 'Resumí los hallazgos principales y las prioridades de mejora...', value: conclusiones,       setter: setConclusiones },
      ].map(campo => (
        <div key={campo.key}>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {campo.label} <span className="text-lvogs-rojo">*</span>
          </label>
          <textarea
            rows={campo.rows}
            placeholder={campo.placeholder}
            value={campo.value}
            onChange={e => campo.setter(e.target.value)}
            disabled={enviado}
            className="input resize-none disabled:opacity-60 disabled:cursor-default"
          />
        </div>
      ))}

      {!enviado && (
        <button
          onClick={enviar}
          disabled={!valido}
          className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Enviar diagnóstico →
        </button>
      )}
    </div>

    {/* Bloque 3: Card de resumen post-envío */}
    {enviado && (
      <div className="rounded-xl border-2 border-sena-verde bg-sena-verde-claro p-6 space-y-3">
        <p className="font-semibold text-gray-800">
          ✓ Diagnóstico enviado al Plan Integral — +20 XP
        </p>
        <div className="text-sm text-gray-700 space-y-1">
          <p><span className="font-medium">Inventario:</span> {inventarioM4 ? `${Object.values(inventarioM4).reduce((s,n) => s+n, 0)} animales en 7 categorías` : 'Ver datos en M4'}</p>
          <p><span className="font-medium">Infraestructura:</span> {infraestructura.slice(0, 80)}{infraestructura.length > 80 ? '…' : ''}</p>
          <p><span className="font-medium">Conclusiones:</span> {conclusiones.slice(0, 80)}{conclusiones.length > 80 ? '…' : ''}</p>
        </div>
        <p className="text-sm text-lvogs-gris">
          Presioná Siguiente para ir a la Retroalimentación.
        </p>
      </div>
    )}
  </div>

  {/* Chigui */}
  <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
    <Chigui zonaId="zona1" momentoId="m6" contexto="evidencia_lista" minimizable />
  </div>
</ZonaLayout>
```

---

## Completado y XP

```ts
useEffect(() => {
  if (enviado && !registrado.current && !yaCompletado) {
    registrado.current = true
    guardarDecisionNarrativa('m6', JSON.stringify({
      infraestructura,
      recursosNaturales,
      talentHumano,
      conclusiones,
    }))
    agregarXP({ cantidad: 20, motivo: 'Diagnóstico de El Porvenir entregado' })
    completarMomento('zona1', 'm6')
  }
}, [enviado, yaCompletado, infraestructura, recursosNaturales,
    talentHumano, conclusiones, guardarDecisionNarrativa, agregarXP, completarMomento])
```
