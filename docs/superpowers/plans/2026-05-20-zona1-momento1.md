# Zona 1 — Momento 1 (Activación) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir la página Momento 1 de Zona 1 (pantalla inmersiva "Misión: salvar El Porvenir") con chat progresivo de dos rondas con Don Esteban, cuya elección final persiste como decisión narrativa que afecta el Momento 2.

**Architecture:** Hook `useChatEsteban` maneja la máquina de estados del chat y recibe `videoIniciado: boolean` para desbloquear el flujo. `Momento1Activacion` orquesta el layout hero/chat usando `ZonaLayout`. La decisión final se persiste en `ProgresoContext` como estado independiente (`decisionesNarrativas`).

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6, contextos propios (AuthContext, ProgresoContext).

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Modificar | `frontend/src/components/shared/VideoPlayer.tsx` | Agregar prop `onPlay` |
| Modificar | `frontend/src/context/ProgresoContext.tsx` | Agregar `decisionesNarrativas` + `guardarDecisionNarrativa` |
| Modificar | `frontend/src/components/shared/Chigui.tsx` | Agregar diálogos `zona2/m1` para memoria narrativa |
| Crear | `frontend/src/pages/zona1/hooks/useChatEsteban.ts` | Máquina de estados del chat con Don Esteban |
| Crear | `frontend/src/pages/zona1/Zona1Router.tsx` | Routing `/aprendiz/zona1/*` con stubs m2–m7 |
| Crear | `frontend/src/pages/zona1/Momento1Activacion.tsx` | Página completa M1 |
| Modificar | `frontend/src/pages/aprendiz/RutaAprendiz.tsx` | Reemplazar placeholder zona1 por `Zona1Router` |

---

## Task 1: Agregar prop `onPlay` a VideoPlayer

**Files:**
- Modify: `frontend/src/components/shared/VideoPlayer.tsx`

- [ ] **Step 1: Agregar `onPlay` a la interfaz y al elemento `<video>`**

En `frontend/src/components/shared/VideoPlayer.tsx`, en la interfaz `VideoPlayerProps` (línea 12 aprox), agregar después de `onEnded`:

```typescript
onPlay?: () => void           // callback cuando inicia la reproducción
```

En el componente, cambiar la prop destructurada (línea 29 aprox):
```typescript
export default function VideoPlayer({
  ...
  onEnded,
  onPlay,
  className = '',
}: VideoPlayerProps) {
```

En el elemento `<video>` (línea 108 aprox), agregar el handler:
```typescript
<video
  ref={videoRef}
  src={src}
  className="w-full aspect-video object-contain"
  autoPlay={autoPlay}
  onError={handleError}
  onTimeUpdate={handleTimeUpdate}
  onEnded={() => { setPlaying(false); onEnded?.() }}
  onPlay={() => { setPlaying(true); onPlay?.() }}
  onPause={() => setPlaying(false)}
/>
```

También actualizar `togglePlay` para disparar `onPlay` al iniciar:
```typescript
const togglePlay = () => {
  const v = videoRef.current
  if (!v) return
  if (v.paused) { v.play(); setPlaying(true); onPlay?.() }
  else          { v.pause(); setPlaying(false) }
}
```

- [ ] **Step 2: Verificar que TypeScript compila sin errores**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores relacionados con VideoPlayer.

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/components/shared/VideoPlayer.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat: add onPlay callback prop to VideoPlayer"
```

---

## Task 2: Extender ProgresoContext con decisionesNarrativas

**Files:**
- Modify: `frontend/src/context/ProgresoContext.tsx`

- [ ] **Step 1: Ampliar la interfaz `ProgresoContextType`**

En `frontend/src/context/ProgresoContext.tsx`, en la interfaz `ProgresoContextType` (después de `ultimoXP: XPEvent | null`), agregar:

```typescript
decisionesNarrativas: Partial<Record<MomentoId, string>>
guardarDecisionNarrativa: (momentoId: MomentoId, valor: string) => void
```

- [ ] **Step 2: Agregar estado y función en el provider**

Dentro de `ProgresoProvider`, después de la línea `const [ultimoXP, setUltimoXP] = useState...`, agregar:

```typescript
const [decisionesNarrativas, setDecisionesNarrativas] = useState<Partial<Record<MomentoId, string>>>({})

const guardarDecisionNarrativa = (momentoId: MomentoId, valor: string) => {
  setDecisionesNarrativas(prev => ({ ...prev, [momentoId]: valor }))
}
```

- [ ] **Step 3: Exponer en el valor del contexto**

En el `<ProgresoContext.Provider value={{...}}>`, agregar:

```typescript
decisionesNarrativas,
guardarDecisionNarrativa,
```

- [ ] **Step 4: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 5: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/context/ProgresoContext.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat: add decisionesNarrativas state to ProgresoContext"
```

---

## Task 3: Agregar diálogos de memoria narrativa a Chigui

**Files:**
- Modify: `frontend/src/components/shared/Chigui.tsx`

- [ ] **Step 1: Agregar dos diálogos en `DIALOGOS.zona2.m1`**

En `frontend/src/components/shared/Chigui.tsx`, en el objeto `DIALOGOS`, dentro de `zona2.m1` (que actualmente tiene solo `{ id: 'bienvenida', ... }`), agregar los dos diálogos nuevos:

```typescript
zona2: {
  m1: [
    { id: 'bienvenida', tipo: 'info',
      texto: 'Bienvenido a la Zona de Planeación. Recuerda: no te asustes con los números. Piensa en cada peso como una inversión, no un gasto.' },
    { id: 'bienvenida_observador', tipo: 'info',
      texto: 'Veo que eres de los que primero miran antes de actuar. Eso es sabiduría. Aquí cada detalle cuenta.' },
    { id: 'bienvenida_comunicador', tipo: 'info',
      texto: 'Tu instinto de hablar con todos es valioso. Las personas de la finca saben cosas que los números no muestran.' },
  ],
  // ... resto de zona2 sin cambios
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/components/shared/Chigui.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat: add narrative memory dialogs to Chigui zona2/m1"
```

---

## Task 4: Crear hook `useChatEsteban`

**Files:**
- Create: `frontend/src/pages/zona1/hooks/useChatEsteban.ts`

- [ ] **Step 1: Crear el directorio y el archivo**

Crear `frontend/src/pages/zona1/hooks/useChatEsteban.ts` con el siguiente contenido completo:

```typescript
import { useState, useEffect, useCallback, useRef } from 'react'

export type FaseChat = 'bloqueado' | 'intro' | 'ronda1' | 'espera' | 'ronda2' | 'completado'

export interface MensajeChat {
  id: string
  autor: 'esteban' | 'aprendiz'
  texto: string
}

export interface OpcionChat {
  id: string
  texto: string
}

// ---- Script completo ----
const SCRIPT_INTRO = [
  'Buenas… me alegra que hayas venido. Soy Esteban Ríos, dueño de El Porvenir.',
  'La finca está pasando por un momento difícil. El ganado está flaco, la producción bajó, y el banco me está apretando.',
]

const OPCIONES_RONDA1: OpcionChat[] = [
  { id: 'r1_a', texto: 'Don Esteban, cuente conmigo.' },
  { id: 'r1_b', texto: '¿Cuánto tiempo tenemos?' },
]

const RESPUESTA_R1: Record<string, string> = {
  r1_a: 'Eso es lo que necesitaba escuchar.',
  r1_b: 'Poco. Por eso necesito alguien que entienda esto rápido.',
}

const SCRIPT_ESPERA = [
  'Lo que más me preocupa es que no sé bien qué está fallando. Necesito alguien que me ayude a ver la finca con ojos frescos.',
  'Pero antes de empezar… ¿cómo prefiere trabajar usted?',
]

const OPCIONES_RONDA2: OpcionChat[] = [
  { id: 'r2_a', texto: 'Primero observo todo sin tocar nada, luego hablo.' },
  { id: 'r2_b', texto: 'Me gusta preguntar a todos desde el primer día.' },
]

const DECISION_MAP: Record<string, string> = {
  r2_a: 'observador',
  r2_b: 'comunicador',
}

const MENSAJE_FINAL = 'Bien. Entonces empecemos. La finca lo espera.'

// ---- Hook ----
export default function useChatEsteban(videoIniciado: boolean) {
  const [mensajes, setMensajes]               = useState<MensajeChat[]>([])
  const [fase, setFase]                       = useState<FaseChat>('bloqueado')
  const [opcionesActuales, setOpcionesActuales] = useState<OpcionChat[] | null>(null)
  const [eleccionFinal, setEleccionFinal]     = useState<string | null>(null)
  const [escribiendo, setEscribiendo]         = useState(false)
  const procesandoRef                         = useRef(false)

  const enviarSecuencial = useCallback(async (textos: string[], onComplete: () => void) => {
    if (procesandoRef.current) return
    procesandoRef.current = true
    setEscribiendo(true)

    for (let i = 0; i < textos.length; i++) {
      if (i > 0) await new Promise<void>(r => setTimeout(r, 800))
      const texto = textos[i]
      setMensajes(prev => [...prev, {
        id: `e-${Date.now()}-${i}`,
        autor: 'esteban',
        texto,
      }])
    }

    setEscribiendo(false)
    procesandoRef.current = false
    setTimeout(onComplete, 400)
  }, [])

  // Desbloquear al iniciar video
  useEffect(() => {
    if (videoIniciado && fase === 'bloqueado') {
      setFase('intro')
      enviarSecuencial(SCRIPT_INTRO, () => {
        setFase('ronda1')
        setOpcionesActuales(OPCIONES_RONDA1)
      })
    }
  }, [videoIniciado, fase, enviarSecuencial])

  const handleEleccion = useCallback((opcionId: string) => {
    if (fase === 'ronda1') {
      const opcion = OPCIONES_RONDA1.find(o => o.id === opcionId)
      if (!opcion) return
      setOpcionesActuales(null)
      setMensajes(prev => [...prev, { id: `a-${Date.now()}`, autor: 'aprendiz', texto: opcion.texto }])
      setFase('espera')
      enviarSecuencial([RESPUESTA_R1[opcionId], ...SCRIPT_ESPERA], () => {
        setFase('ronda2')
        setOpcionesActuales(OPCIONES_RONDA2)
      })
    } else if (fase === 'ronda2') {
      const opcion = OPCIONES_RONDA2.find(o => o.id === opcionId)
      if (!opcion) return
      setOpcionesActuales(null)
      setMensajes(prev => [...prev, { id: `a-${Date.now()}`, autor: 'aprendiz', texto: opcion.texto }])
      setEleccionFinal(DECISION_MAP[opcionId])
      enviarSecuencial([MENSAJE_FINAL], () => setFase('completado'))
    }
  }, [fase, enviarSecuencial])

  return { mensajes, fase, opcionesActuales, handleEleccion, eleccionFinal, escribiendo }
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/zona1/hooks/useChatEsteban.ts
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat: add useChatEsteban hook with two-round state machine"
```

---

## Task 5: Crear Zona1Router

**Files:**
- Create: `frontend/src/pages/zona1/Zona1Router.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/Zona1Router.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion from './Momento1Activacion'

function MomentoStub({ num }: { num: number }) {
  return (
    <div className="min-h-screen bg-lvogs-bg flex items-center justify-center">
      <p className="text-lvogs-gris text-sm">Momento {num} — En construcción</p>
    </div>
  )
}

export default function Zona1Router() {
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

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/zona1/Zona1Router.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat: add Zona1Router with m1 and stubs m2-m7"
```

---

## Task 6: Crear Momento1Activacion

**Files:**
- Create: `frontend/src/pages/zona1/Momento1Activacion.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/Momento1Activacion.tsx`:

```typescript
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useChatEsteban from './hooks/useChatEsteban'

export default function Momento1Activacion() {
  const navigate  = useNavigate()
  const { agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const [videoIniciado, setVideoIniciado] = useState(false)
  const chatRef    = useRef<HTMLDivElement>(null)
  const registrado = useRef(false)

  const { mensajes, fase, opcionesActuales, handleEleccion, eleccionFinal, escribiendo } =
    useChatEsteban(videoIniciado)

  // Registrar completado una sola vez
  useEffect(() => {
    if (fase === 'completado' && eleccionFinal && !registrado.current) {
      registrado.current = true
      guardarDecisionNarrativa('m1', eleccionFinal)
      agregarXP({ cantidad: 15, motivo: 'Misión aceptada — El Porvenir' })
      completarMomento('zona1', 'm1')
    }
  }, [fase, eleccionFinal, guardarDecisionNarrativa, agregarXP, completarMomento])

  // Auto-scroll del chat
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [mensajes, escribiendo])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m1"
      puedeAvanzar={fase === 'completado'}
      onSiguiente={() => navigate('/aprendiz/zona1/m2')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-6">

        {/* ===== HERO ===== */}
        <div className="space-y-4">
          {/* Banner de misión */}
          <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                             bg-white/20 text-white">
              RAP 1 — Diagnóstico
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              MISIÓN: SALVAR EL PORVENIR
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              La finca enfrenta una crisis. Don Esteban necesita un gestor ganadero.
              Ese gestor eres tú.
            </p>
          </div>

          {/* Video */}
          <VideoPlayer
            zonaId="zona1"
            momento="m1"
            numero={1}
            titulo="Introducción: La finca El Porvenir"
            descripcion="Video introductorio de la misión"
            onPlay={() => setVideoIniciado(true)}
          />
        </div>

        {/* ===== CHAT ===== */}
        <div className="card flex flex-col" style={{ minHeight: '420px' }}>

          {/* Header Don Esteban */}
          <div className="flex items-center gap-3 p-4 border-b border-gray-100 flex-shrink-0">
            <div className="w-10 h-10 bg-lvogs-tierra rounded-full flex items-center
                            justify-center text-white font-bold text-sm flex-shrink-0">
              DE
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-800">Don Esteban Ríos</p>
              <span className="text-xs text-lvogs-tierra font-medium">Propietario — El Porvenir</span>
            </div>
          </div>

          {/* Área de mensajes */}
          <div className="relative flex-1 overflow-hidden">

            {/* Overlay de bloqueo */}
            {!videoIniciado && (
              <div className="absolute inset-0 bg-white/85 backdrop-blur-sm flex flex-col
                              items-center justify-center z-10">
                <span className="text-3xl mb-3">🔒</span>
                <p className="text-sm text-lvogs-gris text-center px-6">
                  Inicia el video para comenzar la conversación con Don Esteban
                </p>
              </div>
            )}

            <div ref={chatRef} className="absolute inset-0 overflow-y-auto p-4 space-y-3">
              {mensajes.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.autor === 'aprendiz' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                    msg.autor === 'aprendiz'
                      ? 'bg-sena-verde text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}>
                    {msg.texto}
                  </div>
                </div>
              ))}

              {/* Indicador de escritura */}
              {escribiendo && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-xl px-4 py-3 flex gap-1.5 items-center">
                    {[0, 150, 300].map(delay => (
                      <span
                        key={delay}
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Opciones de respuesta */}
          {opcionesActuales && (
            <div className="p-3 border-t border-gray-100 space-y-2 flex-shrink-0">
              {opcionesActuales.map(op => (
                <button
                  key={op.id}
                  onClick={() => handleEleccion(op.id)}
                  className="w-full text-left text-sm bg-sena-verde-claro hover:bg-sena-verde
                             hover:text-white border border-sena-verde-medio rounded-lg px-3 py-2
                             transition-colors duration-150"
                >
                  {op.texto}
                </button>
              ))}
            </div>
          )}

          {/* Estado completado */}
          {fase === 'completado' && (
            <div className="p-3 border-t border-gray-100 text-center flex-shrink-0">
              <span className="text-xs text-sena-verde font-medium">
                ✓ Misión aceptada — presiona Siguiente para continuar
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Chigui flotante — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m1"
          contexto="bienvenida"
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/zona1/Momento1Activacion.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat: add Momento1Activacion page with immersive hero and Don Esteban chat"
```

---

## Task 7: Conectar RutaAprendiz y verificar en el navegador

**Files:**
- Modify: `frontend/src/pages/aprendiz/RutaAprendiz.tsx`

- [ ] **Step 1: Agregar import de Zona1Router**

En `frontend/src/pages/aprendiz/RutaAprendiz.tsx`, agregar al inicio (después de los imports existentes de react-router-dom):

```typescript
import Zona1Router from '@/pages/zona1/Zona1Router'
```

- [ ] **Step 2: Reemplazar el placeholder de zona1**

Cambiar la ruta que dice `Zona 1 — En construcción (Sprint 3)`:

```typescript
// ANTES:
<Route path="zona1/*" element={<div className="p-8 text-center text-lvogs-gris">Zona 1 — En construcción (Sprint 3)</div>} />

// DESPUÉS:
<Route path="zona1/*" element={<Zona1Router />} />
```

- [ ] **Step 3: Conectar el botón "Iniciar zona" del Dashboard a la ruta correcta**

En el `Dashboard` dentro del mismo archivo, el botón "Iniciar zona →" de Zona 1 necesita navegar. Agregar `useNavigate` si no está importado y conectar el botón:

Primero agregar `useNavigate` al import de `react-router-dom`:
```typescript
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
```

Dentro de `Dashboard`, agregar:
```typescript
const navigate = useNavigate()
```

En el botón (dentro del `map` de zonas, donde aparece `{z.disponible && (...)}`) agregar `onClick`:
```typescript
{z.disponible && (
  <button
    onClick={() => navigate(`/aprendiz/${z.id}`)}
    className="btn-primary w-full mt-4 text-xs py-2"
  >
    Iniciar zona →
  </button>
)}
```

- [ ] **Step 4: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 5: Levantar el servidor de desarrollo y probar en el navegador**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npm run dev
```

Abrir `http://localhost:5176` y verificar el siguiente flujo:

1. Login como aprendiz → llega al Dashboard
2. Click en "Iniciar zona →" de Zona 1 → navega a `/aprendiz/zona1/m1`
3. La página muestra: header de LVOGS con barra de progreso, banner de misión verde, VideoPlayer con placeholder, chat bloqueado con candado
4. Chigui aparece en esquina inferior derecha (desktop) con texto de bienvenida
5. Click en play del VideoPlayer → overlay del chat desaparece, Don Esteban empieza a escribir con indicador de puntos animados
6. Aparecen los dos mensajes iniciales → luego opciones de Ronda 1
7. Elegir cualquier opción → aparece la respuesta del aprendiz (burbuja verde derecha) + respuesta de Don Esteban + 2 mensajes de espera → opciones de Ronda 2
8. Elegir una opción de Ronda 2 → mensaje final → chat muestra "✓ Misión aceptada"
9. Botón "Siguiente →" se habilita y navega a `/aprendiz/zona1/m2` (stub)
10. Toast de XP aparece brevemente (+15 XP)

- [ ] **Step 6: Commit final**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/aprendiz/RutaAprendiz.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat: wire Zona1Router into RutaAprendiz, connect Dashboard navigate"
```
