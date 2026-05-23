# Zona 1 — Momento 2: FincaElPorvenir3D + Integración

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Escena 3D de exploración de la finca + integración en M2 como fase previa al matching ODS existente.

---

## Contexto

M2 "Contextualización" ya tiene el matching ODS (drag-and-drop ODS 2/12/15 ↔ situaciones). Este spec agrega una **fase 3D previa**: el aprendiz recorre la finca El Porvenir en Three.js, inspecciona los 11 bovinos haciendo clic en cada uno, y solo al confirmar todos accede al matching ODS.

Si Three.js falla (GPU débil, browser sin WebGL), un Error Boundary activa automáticamente el fallback: M2 salta directo al matching ODS.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Instalar | `npm install three @react-three/fiber @react-three/drei` |
| Crear | `frontend/src/components/shared/Boundary3D.tsx` |
| Crear | `frontend/src/components/shared/FincaElPorvenir3D.tsx` |
| Crear | `frontend/src/pages/zona1/hooks/useFase3D.ts` |
| Modificar | `frontend/src/pages/zona1/Momento2Contextualizacion.tsx` |

---

## Hook `useFase3D`

```ts
// Archivo: frontend/src/pages/zona1/hooks/useFase3D.ts

export default function useFase3D() {
  const [inspeccionados, setInspeccionados] = useState<Set<string>>(new Set())
  const [fallbackActivo, setFallbackActivo] = useState(false)

  const TOTAL_ANIMALES = 11

  const todosInspeccionados = inspeccionados.size >= TOTAL_ANIMALES

  const registrarInspeccion = useCallback((animalId: string) => {
    setInspeccionados(prev => new Set([...prev, animalId]))
  }, [])

  const activarFallback = useCallback(() => {
    setFallbackActivo(true)
  }, [])

  return {
    inspeccionados,
    todosInspeccionados,
    fallbackActivo,
    registrarInspeccion,
    activarFallback,
  }
}
```

Estado de sesión UI solamente — no persiste en `ProgresoContext`.

---

## `Boundary3D.tsx`

Componente de clase React (Error Boundary no puede ser funcional):

```tsx
// Archivo: frontend/src/components/shared/Boundary3D.tsx

import { Component, ReactNode } from 'react'

interface Props {
  onError: () => void
  children: ReactNode
  className?: string
}

interface State { hasError: boolean }

export default class Boundary3D extends Component<Props, State> {
  state: State = { hasError: false }

  componentDidCatch() {
    this.props.onError()
    this.setState({ hasError: true })
  }

  render() {
    if (this.state.hasError) return null
    return <div className={this.props.className}>{this.props.children}</div>
  }
}
```

Cuando `componentDidCatch` se dispara: llama `onError()` (activa fallback en el hook) y deja de renderizar el canvas.

---

## `FincaElPorvenir3D.tsx`

### Props

```ts
interface FincaElPorvenir3DProps {
  onAnimalConfirmado: (animalId: string) => void  // llamado al presionar "✓ Registrar observación"
  inspeccionados:     Set<string>                 // IDs ya confirmados → emisivo verde
  modoLibre?:         boolean                     // si true: sin lógica de completado (demos)
}
```

`onAnimalClick` (abrir overlay) es estado **interno** del componente. Solo `onAnimalConfirmado` sale hacia el padre.

### Datos de los bovinos (constante interna)

```ts
const BOVINOS = [
  // Potrero La Esperanza (x: -18)
  { id: 'b1',  potrero: 'esperanza', pos: [-20, 0, -4],  categoria: 'Vaca parida',       observacion: 'Condición corporal baja (2/5). Ternero al pie visible.' },
  { id: 'b2',  potrero: 'esperanza', pos: [-17, 0,  2],  categoria: 'Vaca parida',       observacion: 'Producción láctea reducida. Ubre con signos de mastitis leve.' },
  { id: 'b3',  potrero: 'esperanza', pos: [-22, 0,  3],  categoria: 'Ternero',           observacion: '~3 meses. Activo pero peso bajo para su edad.' },
  { id: 'b4',  potrero: 'esperanza', pos: [-15, 0, -2],  categoria: 'Novilla de vientre',observacion: 'Lista para primer servicio. Condición buena (3/5).' },
  // Potrero El Recuerdo (x: 0)
  { id: 'b5',  potrero: 'recuerdo',  pos: [ -2, 0, -5],  categoria: 'Novillo de ceba',   observacion: 'Ganancia de peso baja. Pasto escaso en el potrero.' },
  { id: 'b6',  potrero: 'recuerdo',  pos: [  2, 0,  3],  categoria: 'Novillo de ceba',   observacion: 'Cojera leve en pata trasera izquierda.' },
  { id: 'b7',  potrero: 'recuerdo',  pos: [ -3, 0,  4],  categoria: 'Novillo de ceba',   observacion: 'Condición corporal aceptable (3/5).' },
  { id: 'b8',  potrero: 'recuerdo',  pos: [  4, 0, -3],  categoria: 'Toro',              observacion: 'Adulto. CC 4/5. Reproductivamente activo.' },
  // Potrero La Ceiba (x: 18)
  { id: 'b9',  potrero: 'ceiba',     pos: [ 18, 0, -3],  categoria: 'Vaca horra',        observacion: 'Vacía desde hace 8 meses. Posible problema reproductivo.' },
  { id: 'b10', potrero: 'ceiba',     pos: [ 22, 0,  2],  categoria: 'Vaca horra',        observacion: 'Sin ternero. CC moderada (2/5).' },
  { id: 'b11', potrero: 'ceiba',     pos: [ 16, 0,  4],  categoria: 'Ternera',           observacion: '~5 meses. Delgada para su edad.' },
]
```

### Estructura de la escena

```
<Canvas camera={{ position: [0, 25, 35], fov: 60 }}>
  <Sky sunPosition={[100, 20, 100]} />
  <ambientLight intensity={0.6} />
  <directionalLight position={[10, 20, 5]} intensity={1} />
  <OrbitControls
    maxPolarAngle={Math.PI * 0.44}   // ~80° — no ver bajo el suelo
    minDistance={10}
    maxDistance={60}
  />

  {/* Terreno */}
  <mesh rotation={[-Math.PI/2, 0, 0]}>
    <planeGeometry args={[80, 80]} />
    <meshLambertMaterial color="#4a7c3f" />
  </mesh>

  {/* 3 potreros con cercas */}
  <Potrero centro={[-18, 0, 0]} nombre="La Esperanza" />
  <Potrero centro={[0, 0, 0]}   nombre="El Recuerdo" />
  <Potrero centro={[18, 0, 0]}  nombre="La Ceiba" />

  {/* Bovinos */}
  {BOVINOS.map(b => (
    <Bovino
      key={b.id}
      data={b}
      inspeccionado={inspeccionados.has(b.id)}
      onClick={() => onAnimalClick(b.id)}
    />
  ))}
</Canvas>
```

### Componente `<Potrero>`

Cada potrero es 20×20 unidades. Las cercas consisten en:
- 4 postes en las esquinas + postes intermedios cada 5 unidades: `BoxGeometry(0.3, 1.5, 0.3)`, color `#8B4513`
- Alambres entre postes: `Line` de drei con 2 filas horizontales (y=0.6 y y=1.1)
- Etiqueta `Html` de drei con el nombre del potrero, posición centrada arriba de la cerca

### Componente `<Bovino>`

```tsx
function Bovino({ data, inspeccionado, onClick }) {
  const groupRef = useRef()
  const fase = useRef(Math.random() * Math.PI * 2)  // fase aleatoria de oscilación

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8 + fase.current) * 0.05
  })

  const color = inspeccionado ? '#2d6a4f' : (data.categoria === 'Toro' ? '#3B2A1A' : '#8B6914')
  const emisivo = inspeccionado ? '#1a4a30' : '#000000'

  return (
    <group ref={groupRef} position={data.pos} onClick={onClick}>
      {/* Cuerpo */}
      <mesh rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.6, 0.6, 1.8, 8]} />
        <meshLambertMaterial color={color} emissive={emisivo} />
      </mesh>
      {/* Cabeza */}
      <mesh position={[1.1, 0.3, 0]}>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshLambertMaterial color={color} emissive={emisivo} />
      </mesh>
      {/* 4 patas */}
      {[[-0.5, -0.9, 0.4], [-0.5, -0.9, -0.4], [0.5, -0.9, 0.4], [0.5, -0.9, -0.4]].map((p, i) => (
        <mesh key={i} position={p}>
          <cylinderGeometry args={[0.12, 0.12, 0.9, 6]} />
          <meshLambertMaterial color={color} />
        </mesh>
      ))}
    </group>
  )
}
```

### Html overlay (etiqueta flotante)

Renderizado desde `FincaElPorvenir3D` cuando `animalActivoId` coincide con el bovino:

```tsx
{animalActivoId === data.id && (
  <Html position={[0, 2.5, 0]} center distanceFactor={8}>
    <div className="bg-white rounded-xl shadow-lg p-3 w-52 border border-sena-verde-medio text-sm">
      <p className="font-bold text-sena-verde mb-0.5">{data.categoria}</p>
      <p className="text-gray-600 text-xs leading-relaxed mb-2">{data.observacion}</p>
      <button
        onClick={(e) => { e.stopPropagation(); onConfirmar(data.id) }}
        className="w-full bg-sena-verde text-white text-xs py-1.5 rounded-lg font-medium"
      >
        ✓ Registrar observación
      </button>
    </div>
  </Html>
)}
```

`animalActivoId` y `onConfirmar` son props o vienen por contexto desde el componente padre. En la práctica, `FincaElPorvenir3D` maneja `animalActivoId` como estado local.

---

## Integración en `Momento2Contextualizacion`

### Estado local adicional

```ts
const { inspeccionados, todosInspeccionados, fallbackActivo, registrarInspeccion, activarFallback } = useFase3D()
```

### Layout con dos fases

```tsx
<ZonaLayout zonaId="zona1" momentoActual="m2" puedeAvanzar={completado}
  onAnterior={() => navigate('/aprendiz/zona1/m1')}
  onSiguiente={() => navigate('/aprendiz/zona1/m3')}>

  <AnimatePresence mode="wait">

    {/* FASE 1: Exploración 3D */}
    {!todosInspeccionados && !fallbackActivo && (
      <motion.div key="fase3d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="space-y-4">

        <div className="card p-4 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-800">Recorrido: Finca El Porvenir</h2>
            <p className="text-sm text-lvogs-gris">
              Hacé clic en cada bovino para registrar tu observación.
            </p>
          </div>
          <span className="text-sm font-semibold text-sena-verde">
            {inspeccionados.size} / 11
          </span>
        </div>

        <Boundary3D onError={activarFallback} className="h-[300px] md:h-[520px] rounded-xl overflow-hidden">
          <FincaElPorvenir3D
            onAnimalConfirmado={registrarInspeccion}
            inspeccionados={inspeccionados}
          />
        </Boundary3D>
      </motion.div>
    )}

    {/* FASE 2: Matching ODS (contenido M2 existente) */}
    {(todosInspeccionados || fallbackActivo) && (
      <motion.div key="fase-ods" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="space-y-6">
        {/* Contenido existente de M2 sin modificar:
            - Banner "CONTEXTO: ¿POR QUÉ IMPORTA EL PORVENIR?"
            - VideoPlayer tipo="animacion" zona1/m2
            - Card de matching ODS (useMatchingODS hook, mismo código)
        */}
      </motion.div>
    )}

  </AnimatePresence>
</ZonaLayout>
```

### Flujo de callbacks

La señal fluye en dos pasos:
1. Clic en mesh del bovino → `animalActivoId` (estado interno) se actualiza → overlay `Html` aparece
2. Botón "✓ Registrar observación" en el overlay → `onAnimalConfirmado(id)` → `registrarInspeccion(id)` en el hook → `inspeccionados` crece

`animalActivoId` es estado interno de `FincaElPorvenir3D`, nunca sale al padre. Solo `onAnimalConfirmado` es el contrato externo.

---

## Completado y persistencia narrativa

Al completar el matching ODS (igual que antes):

```ts
guardarDecisionNarrativa('m2', JSON.stringify({
  totalInspeccionados: inspeccionados.size,
  animalesIds: [...inspeccionados],
}))
agregarXP({ cantidad: 15, motivo: 'Contexto ODS comprendido' })
completarMomento('zona1', 'm2')
```

M3 y M4 pueden leer `decisionesNarrativas.m2` para referenciar el diagnóstico visual.

---

## Fallback

Si `Boundary3D.componentDidCatch` se dispara → `activarFallback()` → `fallbackActivo = true` → M2 renderiza directamente la fase de matching ODS. El aprendiz no queda bloqueado.

---

## Comportamiento en móvil

- Canvas: `h-[300px]` en mobile, `h-[520px]` en `md:`
- OrbitControls funciona con touch (react-three-fiber lo maneja nativamente)
- Chigui en desktop únicamente (sin cambios)
