import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sky, Html, Line } from '@react-three/drei'
import * as THREE from 'three'

// ---- Geometrías compartidas (module-level — creadas una sola vez) ----
const BODY_GEO = new THREE.CylinderGeometry(0.6, 0.6, 1.8, 8)
const HEAD_GEO = new THREE.SphereGeometry(0.5, 8, 8)
const LEG_GEO  = new THREE.CylinderGeometry(0.12, 0.12, 0.9, 6)
const POST_GEO = new THREE.BoxGeometry(0.3, 1.5, 0.3)

// ---- Posiciones de patas (idénticas en todos los bovinos) ----
const PATAS: [number, number, number][] = [
  [-0.5, -0.9,  0.4],
  [-0.5, -0.9, -0.4],
  [ 0.5, -0.9,  0.4],
  [ 0.5, -0.9, -0.4],
]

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
  const hs = 10

  const postes = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = []
    for (let i = -hs; i <= hs; i += 5) {
      pts.push([cx + i, 0.75, cz - hs])
      pts.push([cx + i, 0.75, cz + hs])
    }
    for (let j = -hs + 5; j < hs; j += 5) {
      pts.push([cx - hs, 0.75, cz + j])
      pts.push([cx + hs, 0.75, cz + j])
    }
    return pts
  }, [cx, cz])

  const [alambre1, alambre2] = useMemo(() => {
    const esquinas: [number, number][] = [
      [cx - hs, cz - hs], [cx + hs, cz - hs],
      [cx + hs, cz + hs], [cx - hs, cz + hs],
      [cx - hs, cz - hs],
    ]
    return [
      esquinas.map(([x, z]) => new THREE.Vector3(x, 0.6, z)),
      esquinas.map(([x, z]) => new THREE.Vector3(x, 1.1, z)),
    ]
  }, [cx, cz])

  return (
    <group>
      {postes.map((pos, i) => (
        <mesh key={`poste-${cx}-${cz}-${i}`} position={pos}>
          <primitive object={POST_GEO} attach="geometry" />
          <meshLambertMaterial color="#8B4513" />
        </mesh>
      ))}
      <Line points={alambre1 as THREE.Vector3[]} color="#8B7355" lineWidth={1.5} />
      <Line points={alambre2 as THREE.Vector3[]} color="#8B7355" lineWidth={1.5} />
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
  data:          BovinoData
  inspeccionado: boolean
  activo:        boolean
  onClick:       () => void
  onConfirmar:   () => void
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

  return (
    <group
      ref={groupRef}
      position={data.pos}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <primitive object={BODY_GEO} attach="geometry" />
        <meshLambertMaterial color={color} emissive={emisivo} />
      </mesh>
      <mesh position={[1.1, 0.3, 0]}>
        <primitive object={HEAD_GEO} attach="geometry" />
        <meshLambertMaterial color={color} emissive={emisivo} />
      </mesh>
      {PATAS.map((p, i) => (
        <mesh key={i} position={p}>
          <primitive object={LEG_GEO} attach="geometry" />
          <meshLambertMaterial color={color} />
        </mesh>
      ))}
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

// ---- Escena interna ----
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
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshLambertMaterial color="#4a7c3f" />
      </mesh>
      {POTREROS.map(p => (
        <PotreroCerca key={p.nombre} cx={p.cx} cz={p.cz} nombre={p.nombre} />
      ))}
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
