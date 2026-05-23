# Zona 1 — Momento 7: Retroalimentación ("Zona 1 Completada")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M7 de Zona 1 — cierre de la zona completa.

---

## Contexto

M7 "Retroalimentación" es el cierre de Zona 1. Muestra un resumen de logros, retroalimentación pedagógica personalizada según el perfil del aprendiz (observador/comunicador de M1), y la insignia `diagnosticador_agudo`. Al montar, completa M7 y desbloquea la insignia. Un checkbox habilita el botón "🏆 Finalizar zona" que navega al Dashboard.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona1/Momento7Retroalimentacion.tsx` |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` — reemplazar `MomentoStub num={7}` |

Sin hook separado. Sin cambios en `Chigui.tsx` (el diálogo `zona1.m7.cierre` ya existe).

---

## Componente `Momento7Retroalimentacion`

### Estado local

```ts
const [checked, setChecked] = useState(false)
```

Un solo boolean. Sin hook separado (YAGNI — no hay lógica reutilizable).

### Datos del contexto

```ts
const {
  progreso, xpTotal, insignias,
  agregarXP, completarMomento, desbloquearInsignia,
  decisionesNarrativas,
} = useProgreso()

const yaCompletado =
  progreso?.zonas?.zona1?.momentosCompletados?.includes('m7') ?? false

const perfilAprendiz = decisionesNarrativas.m1  // 'observador' | 'comunicador' | undefined
```

### Texto de retroalimentación según perfil

```ts
const FEEDBACK_PERFIL: Record<string, string> = {
  observador:   'Tu enfoque metódico fue clave. Antes de actuar, observaste con detalle — esa cualidad es esencial en el diagnóstico ganadero.',
  comunicador:  'Tu instinto de preguntar y dialogar enriqueció el diagnóstico. Las personas de la finca tienen información que los números no muestran.',
}

const textoPerfil = perfilAprendiz
  ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado el diagnóstico con rigor y compromiso técnico.')
  : 'Has completado el diagnóstico con rigor y compromiso técnico.'
```

### Completado al montar

```ts
const registrado = useRef(false)

useEffect(() => {
  if (!yaCompletado && !registrado.current) {
    registrado.current = true
    desbloquearInsignia('diagnosticador_agudo')
    agregarXP({ cantidad: 15, motivo: 'Zona 1 completada' })
    completarMomento('zona1', 'm7')
  }
}, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])
```

El XP y la insignia se otorgan al montar M7 por primera vez, **antes** de que el aprendiz interactúe. El checkbox solo controla el botón de finalización, no la concesión de la insignia.

### `puedeAvanzar` y navegación

```ts
puedeAvanzar={checked}
onAnterior={() => navigate('/aprendiz/zona1/m6')}
onSiguiente={() => navigate('/aprendiz')}   // vuelve al Dashboard
```

---

## Layout

```tsx
<ZonaLayout zonaId="zona1" momentoActual="m7"
  puedeAvanzar={checked}
  onAnterior={() => navigate('/aprendiz/zona1/m6')}
  onSiguiente={() => navigate('/aprendiz')}
>
  <div className="max-w-2xl mx-auto space-y-6">

    {/* Banner */}
    <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
      badge "RAP 1 — Diagnóstico"
      h1 "RETROALIMENTACIÓN: ZONA 1 COMPLETADA"
      p "Has completado el diagnóstico de la finca El Porvenir."
    </div>

    {/* Card 1: Resumen de logros */}
    <div className="card p-6 space-y-3">
      <h2>🏆 Zona 1 — Línea Base completada</h2>
      <p>{xpTotal} XP acumulados en esta sesión</p>
      <div className="flex flex-wrap gap-2">
        {['M1','M2','M3','M4','M5','M6'].map(m => (
          <span key={m} className="badge badge-verde">✓ {m}</span>
        ))}
      </div>
    </div>

    {/* Card 2: Perfil de diagnóstico */}
    <div className="card p-6 space-y-3">
      <h2>🔍 Tu perfil de diagnóstico</h2>
      {perfilAprendiz && (
        <span className="badge badge-azul capitalize">{perfilAprendiz}</span>
      )}
      <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
    </div>

    {/* Card 3: Insignia */}
    <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
      <h2>🎖 Insignia desbloqueada</h2>
      <p className="font-semibold text-gray-800">Diagnosticador Agudo</p>
      <p className="text-sm text-gray-600">
        Has demostrado capacidad para identificar problemas en un sistema ganadero real.
      </p>
    </div>

    {/* Checkbox de confirmación */}
    <div className="card p-4">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={e => setChecked(e.target.checked)}
          className="w-4 h-4 accent-sena-verde"
        />
        <span className="text-sm text-gray-700">
          He revisado mi diagnóstico y estoy listo para continuar
        </span>
      </label>
    </div>

  </div>

  {/* Chigui */}
  <Chigui zonaId="zona1" momentoId="m7" contexto="cierre" minimizable />
</ZonaLayout>
```

**Nota:** `ZonaLayout` ya muestra "🏆 Finalizar zona" automáticamente cuando `momentoActual === 'm7'` (es el último momento). El texto del botón viene del componente ZonaLayout, no hay que cambiarlo.

---

## Resumen de efectos al completar M7

| Efecto | Qué pasa |
|--------|----------|
| `desbloquearInsignia('diagnosticador_agudo')` | Aparece en el listado de insignias del aprendiz |
| `agregarXP({ cantidad: 15, ... })` | Toast de +15 XP, `xpTotal` sube |
| `completarMomento('zona1', 'm7')` | Zona 1 queda marcada como completada |
| Checkbox checked + "Finalizar zona" | Navega a `/aprendiz` (Dashboard) |
