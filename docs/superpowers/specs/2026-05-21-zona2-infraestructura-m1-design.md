# Zona 2 — Infraestructura + Momento 1: Activación ("Planificar El Porvenir")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Infraestructura de Zona 2 (router + conexión a RutaAprendiz) y M1 "Activación".

---

## Contexto

Zona 1 está completa. Zona 2 "Planeación" (RAP 2) comienza con una activación motivacional: un video de testimonio de un ganadero que perdió dinero por no planificar, y Chigui que saluda al aprendiz con un mensaje personalizado según el perfil (observador/comunicador) que eligió en Zona 1 M1.

`ZonaLayout` ya tiene `zona2` configurado (`color: 'bg-lvogs-azul'`, 7 momentos). Los diálogos de Chigui para `zona2.m1` ya existen (`bienvenida`, `bienvenida_observador`, `bienvenida_comunicador`).

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona2/Zona2Router.tsx` |
| Crear | `frontend/src/pages/zona2/Momento1Activacion.tsx` |
| Modificar | `frontend/src/pages/aprendiz/RutaAprendiz.tsx` — reemplazar stub Zona 2 |

Sin cambios en tipos, `ZonaLayout`, `Chigui.tsx` ni `ProgresoContext`.

---

## `Zona2Router.tsx`

```tsx
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion from './Momento1Activacion'

function MomentoStub({ num }: { num: number }) {
  return (
    <div className="min-h-screen bg-lvogs-bg flex items-center justify-center">
      <p className="text-lvogs-gris text-sm">Momento {num} — En construcción</p>
    </div>
  )
}

export default function Zona2Router() {
  return (
    <Routes>
      <Route index element={<Navigate to="m1" replace />} />
      <Route path="m1" element={<Momento1Activacion />} />
      <Route path="m2" element={<MomentoStub num={2} />} />
      <Route path="m3" element={<MomentoStub num={3} />} />
      <Route path="m4" element={<MomentoStub num={4} />} />
      <Route path="m5" element={<MomentoStub num={5} />} />
      <Route path="m6" element={<MomentoStub num={6} />} />
      <Route path="m7" element={<MomentoStub num={7} />} />
    </Routes>
  )
}
```

---

## Cambio en `RutaAprendiz.tsx`

```tsx
// ANTES:
<Route path="zona2/*" element={<div className="p-8 text-center text-lvogs-gris">Zona 2 — En construcción (Sprint 5)</div>} />

// DESPUÉS:
import Zona2Router from '@/pages/zona2/Zona2Router'
<Route path="zona2/*" element={<Zona2Router />} />
```

---

## `Momento1Activacion.tsx` (Zona 2)

### Estado local

```ts
const [videoIniciado, setVideoIniciado] = useState(false)
const registrado = useRef(false)
```

### Datos del contexto

```ts
const { progreso, agregarXP, completarMomento, decisionesNarrativas } = useProgreso()

const yaCompletado =
  progreso?.zonas?.zona2?.momentosCompletados?.includes('m1') ?? false

const perfilM1 = decisionesNarrativas.m1  // 'observador' | 'comunicador' | undefined

const chigiuContexto =
  perfilM1 === 'observador'  ? 'bienvenida_observador'
: perfilM1 === 'comunicador' ? 'bienvenida_comunicador'
: 'bienvenida'
```

### Completado al iniciar el video

```ts
useEffect(() => {
  if (videoIniciado && !registrado.current && !yaCompletado) {
    registrado.current = true
    agregarXP({ cantidad: 10, motivo: 'Zona 2 — Planeación iniciada' })
    completarMomento('zona2', 'm1')
  }
}, [videoIniciado, yaCompletado, agregarXP, completarMomento])
```

Si `yaCompletado = true`: `videoIniciado` se inicializa en `true` para que `puedeAvanzar` esté activo desde el primer render.

```ts
const [videoIniciado, setVideoIniciado] = useState(yaCompletado)
```

### Layout

```tsx
<ZonaLayout
  zonaId="zona2"
  momentoActual="m1"
  puedeAvanzar={videoIniciado}
  onSiguiente={() => navigate('/aprendiz/zona2/m2')}
>
  <div className="space-y-6">

    {/* Banner azul */}
    <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
      badge "RAP 2 — Planeación"
      h1 "MISIÓN: PLANIFICAR EL FUTURO DE EL PORVENIR"
      p "Ya sabés qué hay en la finca. Ahora viene lo difícil:
         planificar cómo mejorarla con los recursos disponibles."
    </div>

    {/* Video testimonio */}
    <VideoPlayer
      zonaId="zona2"
      momento="m1"
      numero={1}
      titulo="Testimonio: lo que cuesta no planificar"
      descripcion="Un ganadero comparte lo que aprendió al no tener un plan"
      onPlay={() => setVideoIniciado(true)}
    />

    {/* Texto motivacional */}
    <div className="card p-6">
      <h2>¿Por qué planificar?</h2>
      <p className="text-sm text-gray-700 leading-relaxed">
        El diagnóstico que hiciste en la Zona 1 reveló los problemas de El Porvenir.
        Sin un plan, esos problemas seguirán. Con un plan basado en datos,
        Don Esteban puede tomar decisiones mejores y más seguras.
      </p>
    </div>

  </div>

  {/* Chigui — desktop */}
  <Chigui zonaId="zona2" momentoId="m1" contexto={chigiuContexto} minimizable />
</ZonaLayout>
```

**Nota:** No hay `onAnterior` — M1 es el primero de la zona. `ZonaLayout` desactiva el botón anterior automáticamente cuando `idxActual === 0`.

---

## XP y completado

- +10 XP al iniciar el video (primer momento de Zona 2, activación simple)
- Sin insignia en M1
- `completarMomento('zona2', 'm1')` marca el progreso de la zona
