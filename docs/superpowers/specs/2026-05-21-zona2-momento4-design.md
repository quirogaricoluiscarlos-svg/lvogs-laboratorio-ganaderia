# Zona 2 — Momento 4: Procedimental ("Simulador de Presupuesto")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M4 de Zona 2.

---

## Contexto

M4 "Procedimental" de Zona 2 es el simulador de presupuesto: el aprendiz ingresa ingresos y egresos mensuales estimados para El Porvenir, el sistema calcula el margen bruto en tiempo real. Al presionar "Calcular" el resultado queda fijo (superávit o déficit), Chigui da feedback contextual, y el momento se completa. Cualquier resultado válido avanza — no hay respuesta "correcta". +20 XP fijo.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona2/hooks/usePresupuestoZ2M4.ts` |
| Crear | `frontend/src/pages/zona2/Momento4Procedimental.tsx` |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` — reemplazar `MomentoStub num={4}` |

---

## Hook `usePresupuestoZ2M4`

### Categorías (constante interna)

```ts
export const INGRESOS_CATS = [
  { id: 'leche',    label: 'Venta de leche' },
  { id: 'carne',    label: 'Venta de carne / novillos' },
  { id: 'animales', label: 'Venta de animales pie de cría' },
] as const

export const EGRESOS_CATS = [
  { id: 'alimentacion',    label: 'Alimentación (suplementos, sales)' },
  { id: 'sanidad',         label: 'Sanidad (vacunas, medicamentos)' },
  { id: 'manoObra',        label: 'Mano de obra' },
  { id: 'infraestructura', label: 'Mantenimiento de infraestructura' },
] as const

const TODAS_IDS = [
  ...INGRESOS_CATS.map(c => c.id),
  ...EGRESOS_CATS.map(c => c.id),
]
```

### Estado interno

```ts
valores:    Record<string, number>   // id → valor ingresado (default 0)
calculado:  boolean                  // true tras presionar "Calcular"
```

### Derivados

```ts
totalIngresos = INGRESOS_CATS.reduce((s, c) => s + (valores[c.id] ?? 0), 0)
totalEgresos  = EGRESOS_CATS.reduce((s, c) => s + (valores[c.id] ?? 0), 0)
margenBruto   = totalIngresos - totalEgresos
esDeficit     = margenBruto < 0
completado    = calculado
puedeCalcular = !calculado && Object.values(valores).some(v => v > 0)
```

### API pública

```ts
usePresupuestoZ2M4(yaCompletado?: boolean)
→ {
    ingresos:       typeof INGRESOS_CATS
    egresos:        typeof EGRESOS_CATS
    valores,
    totalIngresos,
    totalEgresos,
    margenBruto,
    esDeficit,
    calculado,
    completado,
    puedeCalcular,
    setValor,       // (id: string, v: number) => void — no-op si calculado
    calcular,       // () => void — setCalculado(true) si puedeCalcular
  }
```

### `setValor(id, v)`

```ts
if (calculado) return
setValores(prev => ({ ...prev, [id]: Math.max(0, v) }))
```

### Inicialización con `yaCompletado = true`

```ts
valores    = { leche: 3000000, carne: 2000000, animales: 500000,
               alimentacion: 1500000, sanidad: 300000, manoObra: 800000, infraestructura: 200000 }
calculado  = true
// margenBruto resultante: 2700000 (superávit de ejemplo)
```

---

## Layout de `Momento4Procedimental` (Zona 2)

```tsx
<ZonaLayout zonaId="zona2" momentoActual="m4"
  puedeAvanzar={completado}
  onAnterior={() => navigate('/aprendiz/zona2/m3')}
  onSiguiente={() => navigate('/aprendiz/zona2/m5')}
>
  <div className="space-y-6">

    {/* Bloque 1: Banner + Animación */}
    <div className="space-y-4">
      <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
        badge "RAP 2 — Planeación"
        h1 "PROCEDIMENTAL: SIMULADOR DE PRESUPUESTO"
        p "Ingresá los ingresos y egresos mensuales estimados
           de El Porvenir para ver si el plan es viable."
      </div>
      <VideoPlayer zonaId="zona2" momento="m4" numero={1} tipo="animacion"
        titulo="Demo: cómo usar el simulador de presupuesto"
        descripcion="Cómo ingresar datos y ver el resultado" />
    </div>

    {/* Bloque 2: Tabla de presupuesto */}
    <div className="card p-6 space-y-6">

      {/* Sección INGRESOS */}
      <div>
        <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          📈 Ingresos mensuales estimados
        </h2>
        <div className="space-y-2">
          {ingresos.map(cat => (
            <div key={cat.id} className="flex items-center gap-4 py-2
                                          border-b border-gray-50">
              <span className="flex-1 text-sm text-gray-700">{cat.label}</span>
              <div className="flex items-center gap-1">
                <span className="text-xs text-lvogs-gris">$</span>
                <input type="number" min="0"
                  value={valores[cat.id] || ''}
                  onChange={e => setValor(cat.id, Number(e.target.value))}
                  disabled={calculado}
                  placeholder="0"
                  className="w-32 text-right input py-1.5 text-sm
                             disabled:opacity-60 disabled:cursor-default" />
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 py-2 font-semibold">
            <span className="flex-1 text-sm text-gray-800">Total ingresos</span>
            <span className="text-sm text-sena-verde">$ {totalIngresos.toLocaleString('es-CO')}</span>
          </div>
        </div>
      </div>

      {/* Sección EGRESOS */}
      <div>
        <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          📉 Egresos mensuales estimados
        </h2>
        <div className="space-y-2">
          {egresos.map(cat => (
            <div key={cat.id} className="flex items-center gap-4 py-2
                                          border-b border-gray-50">
              <span className="flex-1 text-sm text-gray-700">{cat.label}</span>
              <div className="flex items-center gap-1">
                <span className="text-xs text-lvogs-gris">$</span>
                <input type="number" min="0"
                  value={valores[cat.id] || ''}
                  onChange={e => setValor(cat.id, Number(e.target.value))}
                  disabled={calculado}
                  placeholder="0"
                  className="w-32 text-right input py-1.5 text-sm
                             disabled:opacity-60 disabled:cursor-default" />
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 py-2 font-semibold">
            <span className="flex-1 text-sm text-gray-800">Total egresos</span>
            <span className="text-sm text-lvogs-rojo">$ {totalEgresos.toLocaleString('es-CO')}</span>
          </div>
        </div>
      </div>

      {/* Resultado — visible solo post-cálculo */}
      {calculado && (
        <div className={`rounded-xl border-2 p-4 ${
          esDeficit
            ? 'border-lvogs-rojo bg-lvogs-rojo-claro'
            : 'border-sena-verde bg-sena-verde-claro'
        }`}>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-800">Margen bruto mensual</span>
            <span className={`font-bold text-lg ${
              esDeficit ? 'text-lvogs-rojo' : 'text-sena-verde'
            }`}>
              $ {margenBruto.toLocaleString('es-CO')}
            </span>
          </div>
          <p className="text-sm mt-1 text-gray-600">
            {esDeficit
              ? '⚠️ Déficit — los egresos superan los ingresos. Revisá con Chigui.'
              : '✓ Superávit — el plan es financieramente viable.'}
          </p>
        </div>
      )}

      {/* Botón calcular */}
      {!calculado && (
        <button onClick={calcular} disabled={!puedeCalcular}
          className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed">
          Calcular presupuesto →
        </button>
      )}

      {/* Completado */}
      {completado && (
        <div className="text-center py-1">
          <span className="text-xs text-lvogs-gris">
            ✓ +20 XP — Presupuesto guardado. Presioná Siguiente para continuar.
          </span>
        </div>
      )}
    </div>
  </div>

  {/* Chigui — desktop */}
  <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
    <Chigui zonaId="zona2" momentoId="m4"
      contexto={calculado && esDeficit ? 'presupuesto_deficit' : 'proveedor'}
      minimizable />
  </div>
</ZonaLayout>
```

---

## Completado y XP

```ts
const yaCompletado = progreso?.zonas?.zona2?.momentosCompletados?.includes('m4') ?? false

useEffect(() => {
  if (completado && !registrado.current && !yaCompletado) {
    registrado.current = true
    agregarXP({ cantidad: 20, motivo: 'Presupuesto de El Porvenir calculado' })
    completarMomento('zona2', 'm4')
  }
}, [completado, yaCompletado, agregarXP, completarMomento])
```

**Sin `guardarDecisionNarrativa`:** `MomentoId` solo acepta 'm1'–'m7' (compartido entre zonas). La persistencia del presupuesto se agregará cuando M6 Zona 2 esté diseñado y se extienda el tipo si es necesario.
