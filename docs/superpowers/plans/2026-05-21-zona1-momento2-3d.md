# Zona 1 — Momento 2: FincaElPorvenir3D Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Agregar una escena 3D de exploración de la finca El Porvenir como fase previa al matching ODS existente en M2, con fallback automático si Three.js no carga.

**Architecture:** Hook `useFase3D` maneja el estado de la exploración (animales inspeccionados, fallback). `Boundary3D` es un React Error Boundary de clase que captura errores de Three.js. `FincaElPorvenir3D` es la escena Three.js autocontenida. `Momento2Contextualizacion` orquesta las dos fases con AnimatePresence de Framer Motion.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, three.js, @react-three/fiber, @react-three/drei, framer-motion (ya instalado).

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Instalar | `three @react-three/fiber @react-three/drei @types/three` | Ecosistema Three.js |
| Crear | `frontend/src/pages/zona1/hooks/useFase3D.ts` | Estado de exploración 3D |
| Crear | `frontend/src/components/shared/Boundary3D.tsx` | React Error Boundary para canvas Three.js |
| Crear | `frontend/src/components/shared/FincaElPorvenir3D.tsx` | Escena 3D completa |
| Modificar | `frontend/src/pages/zona1/Momento2Contextualizacion.tsx` | Agrega fase 3D antes del matching ODS |

---

## Task 1: Instalar dependencias Three.js

**Files:**
- (ningún archivo fuente — solo package.json)

- [ ] **Step 1: Instalar paquetes**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npm install three @react-three/fiber @react-three/drei
npm install --save-dev @types/three
```

Esperado: instalación exitosa, sin errores fatales (las advertencias de audit son normales).

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

---

## Task 2: Crear hook `useFase3D`

**Files:**
- Create: `frontend/src/pages/zona1/hooks/useFase3D.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/hooks/useFase3D.ts`:

```typescript
import { useState, useCallback } from 'react'

const TOTAL_ANIMALES = 11

export default function useFase3D() {
  const [inspeccionados, setInspeccionados] = useState<Set<string>>(new Set())
  const [fallbackActivo, setFallbackActivo] = useState(false)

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

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

---

## Task 3: Crear `Boundary3D`

**Files:**
- Create: `frontend/src/components/shared/Boundary3D.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/components/shared/Boundary3D.tsx`:

```typescript
import { Component, ReactNode } from 'react'

interface Props {
  onError:    () => void
  children:   ReactNode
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

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

---

## Task 4: Crear `FincaElPorvenir3D`

**Files:**
- Create: `frontend/src/components/shared/FincaElPorvenir3D.tsx`

- [ ] **Step 1: Crear el archivo con la escena completa**

Crear `frontend/src/components/shared/FincaElPorvenir3D.tsx`:

```typescript
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sky, Html, Line } from '@react-three/drei'
import * as THREE from 'three'

// ---- Tipos ----
interface BovinoData {
  id:          string
  potrero:     string
  pos:         [number, number, number]
  categoria:   string
  observacion: string
}

// ---- Datos ----
const BOVINOS: BovinoData[] = [
  { id: 'b1',  potrero: 'esperanza', pos: [-20,  0, -4], categoria: 'Vaca parida',        observacion: 'Condición corporal baja (2/5). Ternero al pie visible.' },
  { id: 'b2',  potrero: 'esperanza', pos: [-17,  0,  2], categoria: 'Vaca parida',        observacion: 'Producción láctea reducida. Ubre con signos de mastitis leve.' },
  { id: 'b3',  potrero: 'esperanza', pos: [-22,  0,  3], categoria: 'Ternero',            observacion: '~3 meses. Activo pero peso bajo para su edad.' },
  { id: 'b4',  potrero: 'esperanza', pos: [-15,  0, -2], categoria: 'Novilla de vientre', observacion: 'Lista para primer servicio. Condición buena (3/5).' },
  { id: 'b5',  potrero: 'recuerdo',  pos: [ -2,  0, -5], categoria: 'Novillo de ceba',    observacion: 'Ganancia de peso baja. Pasto escaso en el potrero.' },
  { id: 'b6',  potrero: 'recuerdo',  pos: [  2,  0,  3], categoria: 'Novillo de ceba',    observacion: 'Cojera leve en pata trasera izquierda.' },
  { id: 'b7',  potrero: 'recuerdo',  pos: [ -3,  0,  4], categoria: 'Novillo de ceba',    observacion: 'Condición corporal aceptable (3/5).' },
  { id: 'b8',  potrero: 'recuerdo',  pos: [  4,  0, -3], categoria: 'Toro',               observacion: 'Adulto. CC 4/5. Reproductivamente activo.' },
  { id: 'b9',  potrero: 'ceiba',     pos: [ 18,  0, -3], categoria: 'Vaca horra',         observacion: 'Vacía desde hace 8 meses. Posible problema reproductivo.' },
  { id: 'b10', potrero: 'ceiba',     pos: [ 22,  0,  2], categoria: 'Vaca horra',         observacion: 'Sin ternero. CC moderada (2/5).' },
  { id: 'b11', potrero: 'ceiba',     pos: [ 16,  0,  4], categoria: 'Ternera',            observacion: '~5 meses. Delgada para su edad.' },
]

const POTREROS = [
  { nombre: 'La Esperanza', cx: -18, cz: 0 },
  { nombre: 'El Recuerdo',  cx:   0, cz: 0 },
  { nombre: 'La Ceiba',     cx:  18, cz: 0 },
]

// ---- Potrero con cercas ----
function PotreroCerca({ cx, cz, nombre }: { cx: number; cz: number; nombre: string }) {
  const hs = 10 // half-size del potrero (20x20)

  // Postes: esquinas + intermedios cada 5 unidades
  const postes: [number, number, number][] = []
  for (let i = -hs; i <= hs; i += 5) {
    postes.push([cx + i, 0.75, cz - hs])
    postes.push([cx + i, 0.75, cz + hs])
  }
  for (let j = -hs + 5; j < hs; j += 5) {
    postes.push([cx - hs, 0.75, cz + j])
    postes.push([cx + hs, 0.75, cz + j])
  }

  // Alambres: perímetro a dos alturas
  const esquinas: [number, number][] = [
    [cx - hs, cz - hs], [cx + hs, cz - hs],
    [cx + hs, cz + hs], [cx - hs, cz + hs],
    [cx - hs, cz - hs],  // cierre
  ]
  const alambre1 = esquinas.map(([x, z]) => new THREE.Vector3(x, 0.6, z))
  const alambre2 = esquinas.map(([x, z]) => new THREE.Vector3(x, 1.1, z))

  return (
    <group>
      {postes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.3, 1.5, 0.3]} />
          <meshLambertMaterial color="#8B4513" />
        </mesh>
      ))}
      <Line points={alambre1} color="#8B7355" lineWidth={1.5} />
      <Line points={alambre2} color="#8B7355" lineWidth={1.5} />
      <Html position={[cx, 2.2, cz - hs]} center>
        <div style={{
          background: 'rgba(255,255,255,0.88)',
          padding: '2px 10px',
          borderRadius: 6,
          fontSize: 11,
          fontWeight: 700,
          color: '#2d6a4f',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
        }}>
          {nombre}
        </div>
      </Html>
    </group>
  )
}

// ---- Bovino ----
interface BovinoProps {
  data:         BovinoData
  inspeccionado: boolean
  activo:       boolean
  onClick:      () => void
  onConfirmar:  () => void
}

function Bovino({ data, inspeccionado, activo, onClick, onConfirmar }: BovinoProps) {
  const groupRef = useRef<THREE.Group>(null)
  const fase     = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8 + fase.current) * 0.05
  })

  const color   = inspeccionado ? '#2d6a4f' : (data.categoria === 'Toro' ? '#3B2A1A' : '#8B6914')
  const emisivo = inspeccionado ? '#1a4a30' : '#000000'
  const patas: [number, number, number][] = [
    [-0.5, -0.9,  0.4],
    [-0.5, -0.9, -0.4],
    [ 0.5, -0.9,  0.4],
    [ 0.5, -0.9, -0.4],
  ]

  return (
    <group
      ref={groupRef}
      position={data.pos}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {/* Cuerpo */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.6, 0.6, 1.8, 8]} />
        <meshLambertMaterial color={color} emissive={emisivo} />
      </mesh>

      {/* Cabeza */}
      <mesh position={[1.1, 0.3, 0]}>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshLambertMaterial color={color} emissive={emisivo} />
      </mesh>

      {/* 4 patas */}
      {patas.map((p, i) => (
        <mesh key={i} position={p}>
          <cylinderGeometry args={[0.12, 0.12, 0.9, 6]} />
          <meshLambertMaterial color={color} />
        </mesh>
      ))}

      {/* Overlay Html — solo cuando está activo */}
      {activo && (
        <Html position={[0, 2.8, 0]} center distanceFactor={8}>
          <div style={{
            background: 'white',
            borderRadius: 12,
            boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
            padding: '12px',
            width: 200,
            border: '1.5px solid #C0DD97',
          }}>
            <p style={{ fontWeight: 700, color: '#3B6D11', fontSize: 13, margin: '0 0 4px' }}>
              {data.categoria}
            </p>
            <p style={{ color: '#555', fontSize: 11, lineHeight: 1.5, margin: '0 0 10px' }}>
              {data.observacion}
            </p>
            <button
              onClick={(e) => { e.stopPropagation(); onConfirmar() }}
              style={{
                width: '100%',
                background: '#3B6D11',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                padding: '6px 0',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ✓ Registrar observación
            </button>
          </div>
        </Html>
      )}
    </group>
  )
}

// ---- Escena interna (dentro del Canvas) ----
interface EscenaProps {
  onAnimalConfirmado: (id: string) => void
  inspeccionados:     Set<string>
}

function Escena({ onAnimalConfirmado, inspeccionados }: EscenaProps) {
  const [animalActivoId, setAnimalActivoId] = useState<string | null>(null)

  const handleClick = (id: string) => {
    setAnimalActivoId(prev => prev === id ? null : id)
  }

  const handleConfirmar = (id: string) => {
    onAnimalConfirmado(id)
    setAnimalActivoId(null)
  }

  return (
    <>
      <Sky sunPosition={[100, 20, 100]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 20, 5]} intensity={1} />
      <OrbitControls
        maxPolarAngle={Math.PI * 0.44}
        minDistance={10}
        maxDistance={60}
      />

      {/* Terreno */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshLambertMaterial color="#4a7c3f" />
      </mesh>

      {/* Potreros */}
      {POTREROS.map(p => (
        <PotreroCerca key={p.nombre} cx={p.cx} cz={p.cz} nombre={p.nombre} />
      ))}

      {/* Bovinos */}
      {BOVINOS.map(b => (
        <Bovino
          key={b.id}
          data={b}
          inspeccionado={inspeccionados.has(b.id)}
          activo={animalActivoId === b.id}
          onClick={() => handleClick(b.id)}
          onConfirmar={() => handleConfirmar(b.id)}
        />
      ))}
    </>
  )
}

// ---- Props y export ----
interface FincaElPorvenir3DProps {
  onAnimalConfirmado: (animalId: string) => void
  inspeccionados:     Set<string>
  modoLibre?:         boolean
}

export default function FincaElPorvenir3D({ onAnimalConfirmado, inspeccionados }: FincaElPorvenir3DProps) {
  return (
    <Canvas
      camera={{ position: [0, 25, 35], fov: 60 }}
      style={{ width: '100%', height: '100%' }}
    >
      <Escena
        onAnimalConfirmado={onAnimalConfirmado}
        inspeccionados={inspeccionados}
      />
    </Canvas>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores. Si hay error en `Line` de drei (tipos de `points`), agregar cast: `alambre1 as THREE.Vector3[]`.

---

## Task 5: Modificar `Momento2Contextualizacion` + verificar en navegador

**Files:**
- Modify: `frontend/src/pages/zona1/Momento2Contextualizacion.tsx`

- [ ] **Step 1: Reemplazar el archivo completo**

Reemplazar el contenido de `frontend/src/pages/zona1/Momento2Contextualizacion.tsx` con:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import Boundary3D from '@/components/shared/Boundary3D'
import FincaElPorvenir3D from '@/components/shared/FincaElPorvenir3D'
import { useProgreso } from '@/context/ProgresoContext'
import useMatchingODS from './hooks/useMatchingODS'
import useFase3D from './hooks/useFase3D'

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m2') ?? false

  const {
    odsItems, situaciones, pares, feedback, draggingId,
    completado, todosPareados, handleDragStart, handleDragEnd, handleDrop, verificar,
  } = useMatchingODS(yaCompletado)

  const {
    inspeccionados, todosInspeccionados, fallbackActivo,
    registrarInspeccion, activarFallback,
  } = useFase3D()

  // Mostrar ODS si: todos inspeccionados, fallback activo, o ya completado previamente
  const mostrarODS = todosInspeccionados || fallbackActivo || yaCompletado

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m2', JSON.stringify({
        totalInspeccionados: inspeccionados.size,
        animalesIds: [...inspeccionados],
      }))
      agregarXP({ cantidad: 15, motivo: 'Contexto ODS comprendido' })
      completarMomento('zona1', 'm2')
    }
  }, [completado, yaCompletado, inspeccionados, guardarDecisionNarrativa, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona1/m1')}
      onSiguiente={() => navigate('/aprendiz/zona1/m3')}
    >
      <AnimatePresence mode="wait">

        {/* ===== FASE 1: Exploración 3D ===== */}
        {!mostrarODS && (
          <motion.div
            key="fase3d"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="card p-4 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-800 mb-0.5">
                  Recorrido: Finca El Porvenir
                </h2>
                <p className="text-sm text-lvogs-gris">
                  Hacé clic en cada bovino para registrar tu observación.
                </p>
              </div>
              <span className="text-sm font-semibold text-sena-verde flex-shrink-0 ml-4">
                {inspeccionados.size} / 11
              </span>
            </div>

            <Boundary3D
              onError={activarFallback}
              className="h-[300px] md:h-[520px] rounded-xl overflow-hidden"
            >
              <FincaElPorvenir3D
                onAnimalConfirmado={registrarInspeccion}
                inspeccionados={inspeccionados}
              />
            </Boundary3D>
          </motion.div>
        )}

        {/* ===== FASE 2: Matching ODS ===== */}
        {mostrarODS && (
          <motion.div
            key="fase-ods"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Bloque 1: Banner + Animación */}
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
                <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                                 bg-white/20 text-white">
                  RAP 1 — Diagnóstico
                </span>
                <h1 className="text-2xl font-bold tracking-tight mb-2">
                  CONTEXTO: ¿POR QUÉ IMPORTA EL PORVENIR?
                </h1>
                <p className="text-sm text-white/80 leading-relaxed">
                  La ganadería sostenible no es solo producción — es seguridad alimentaria,
                  uso responsable de recursos y cuidado del ecosistema. Tres ODS guían este diagnóstico.
                </p>
              </div>
              <VideoPlayer
                zonaId="zona1"
                momento="m2"
                numero={1}
                tipo="animacion"
                titulo="Los ODS y la ganadería sostenible"
                descripcion="Animación sobre ODS 2, 12 y 15 aplicados a la ganadería"
              />
            </div>

            {/* Bloque 2: Matching */}
            <div className="card p-6 space-y-4">
              <div>
                <h2 className="font-semibold text-gray-800 mb-1">
                  Conecta cada ODS con su situación en El Porvenir
                </h2>
                <p className="text-sm text-lvogs-gris">
                  Arrastrá cada ODS hacia la situación que mejor lo representa.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Columna izquierda: ODS draggables */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-lvogs-gris uppercase tracking-wide">
                    ODS
                  </p>
                  {odsItems.map(ods => (
                    pares[ods.id] === null
                      ? (
                        <div
                          key={ods.id}
                          draggable
                          onDragStart={() => handleDragStart(ods.id)}
                          onDragEnd={handleDragEnd}
                          className={`flex items-center gap-3 bg-sena-verde-claro
                                      border-2 border-sena-verde-medio rounded-xl px-4 py-3
                                      cursor-grab select-none transition-all duration-150
                                      hover:border-sena-verde hover:shadow-sm
                                      ${draggingId === ods.id ? 'opacity-50 scale-95' : ''}`}
                        >
                          <span className="text-2xl flex-shrink-0">{ods.emoji}</span>
                          <div>
                            <p className="text-xs font-bold text-sena-verde">{ods.codigo}</p>
                            <p className="text-xs text-lvogs-gris leading-tight">{ods.nombre}</p>
                          </div>
                        </div>
                      )
                      : (
                        <div
                          key={ods.id}
                          className="border-2 border-dashed border-gray-200 rounded-xl h-16
                                     flex items-center justify-center text-xs text-gray-400"
                        >
                          ya asignado
                        </div>
                      )
                  ))}
                </div>

                {/* Columna derecha: drop zones */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-lvogs-gris uppercase tracking-wide">
                    Situaciones
                  </p>
                  {situaciones.map(sit => {
                    const odsEnEstaZona = odsItems.find(o => pares[o.id] === sit.id)
                    const esCorrecta    = odsEnEstaZona
                      ? feedback[odsEnEstaZona.id] === 'correcto'
                      : false
                    return (
                      <div
                        key={sit.id}
                        onDragOver={e => e.preventDefault()}
                        onDrop={() => { if (!esCorrecta) handleDrop(sit.id) }}
                        className={`rounded-xl border-2 p-3 min-h-16 transition-colors duration-150
                          ${!odsEnEstaZona
                            ? 'border-dashed border-gray-300 bg-gray-50 hover:border-sena-verde-medio hover:bg-sena-verde-claro'
                            : esCorrecta
                              ? 'border-sena-verde bg-sena-verde-claro cursor-default'
                              : 'border-sena-verde-medio bg-sena-verde-claro'
                          }`}
                      >
                        {odsEnEstaZona && (
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="text-sm">{odsEnEstaZona.emoji}</span>
                            <span className="text-xs font-semibold text-sena-verde">
                              {odsEnEstaZona.codigo}{esCorrecta ? ' ✓' : ''}
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-gray-700 leading-relaxed">{sit.texto}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {todosPareados && !completado && (
                <button onClick={verificar} className="btn-primary w-full">
                  Verificar conexiones →
                </button>
              )}

              {completado && (
                <div className="text-center py-2">
                  <span className="text-sm text-sena-verde font-medium">
                    ✓ ¡Correcto! Ya entendés cómo conectan los ODS con la realidad de El Porvenir.
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Chigui flotante — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona1" momentoId="m2" contexto="ods" minimizable />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 3: Verificar en el navegador**

Con el frontend corriendo en `http://localhost:5176` y el backend en `http://localhost:8001`:

1. Login como aprendiz → completar M1 (chat Don Esteban) → "Siguiente →"
2. En M2: debe aparecer el canvas 3D con terreno verde, 3 potreros con cercas y 11 bovinos
3. Rotar la cámara con clic + arrastre, hacer zoom con la rueda del mouse
4. Clic en un bovino → aparece overlay con categoría, observación y botón "✓ Registrar observación"
5. Confirmar → el bovino cambia a verde oscuro, el contador "N / 11" sube
6. Repetir hasta los 11 → la fase 3D desaparece con fade, aparece la fase ODS con slide-up
7. Completar el matching ODS → toast +15 XP → "Siguiente →" activo

**Para probar el fallback manualmente:** en `FincaElPorvenir3D.tsx`, dentro de `Escena`, agregar temporalmente `throw new Error('test')` en la primera línea del render. El `Boundary3D` lo capturará, llamará `activarFallback()`, y M2 mostrará directamente la fase ODS. Revertir el `throw` después de verificar.
