# Zona 1 — Momento 1: Activación ("Misión: salvar El Porvenir")

**Fecha:** 2026-05-20  
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles  
**Alcance:** Solo M1 de Zona 1. M2–M7 se especifican en docs separados.

---

## Contexto

`/aprendiz/zona1/*` actualmente muestra un placeholder. Este spec define la página completa del Momento 1 (Activación) y la infraestructura de routing de Zona 1 que soportará los 7 momentos.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona1/Zona1Router.tsx` |
| Crear | `frontend/src/pages/zona1/Momento1Activacion.tsx` |
| Crear | `frontend/src/pages/zona1/hooks/useChatEsteban.ts` |
| Modificar | `frontend/src/pages/aprendiz/RutaAprendiz.tsx` — reemplazar placeholder zona1 |
| Modificar | `frontend/src/types/index.ts` — agregar `decisionesNarrativas` |
| Modificar | `frontend/src/context/ProgresoContext.tsx` — agregar `guardarDecisionNarrativa` |
| Modificar | `frontend/src/components/shared/Chigui.tsx` — agregar diálogos zona2/m1 |

---

## Zona1Router

Componente mínimo que mapea subrutas a momentos:

```
/aprendiz/zona1/       → redirect a /m1
/aprendiz/zona1/m1     → <Momento1Activacion />
/aprendiz/zona1/m2     → stub ("Momento 2 — próximamente")
...
/aprendiz/zona1/m7     → stub
```

Usa `<Routes>` de react-router-dom. Sin lógica de progreso aquí.

---

## Layout de Momento1Activacion

Envuelto en `<ZonaLayout zonaId="zona1" momentoActual="m1" puedeAvanzar={fase==='completado'} onSiguiente={irAM2}>`.

Dentro del `children`, grid `lg:grid-cols-[55%_45%] gap-6` en desktop, columna única en móvil (`grid-cols-1`).

Dentro del `children`, dos columnas en `lg:`, columna única en móvil:

### Columna izquierda — Hero (~55% desktop)

- **Banner de misión:** fondo degradado verde oscuro, texto blanco
  - Eyebrow: badge "RAP 1 — Diagnóstico"  
  - Título: `MISIÓN: SALVAR EL PORVENIR`  
  - Subtítulo: `"La finca enfrenta una crisis. Don Esteban necesita un gestor ganadero. Ese gestor eres tú."`
- **VideoPlayer:** `<VideoPlayer zonaId="zona1" momento="m1" numero={1} onPlay={() => setVideoIniciado(true)} titulo="Introducción: La finca El Porvenir" />`  
  Cuando no existe el archivo, muestra el placeholder automático del componente.

### Columna derecha — Chat (~45% desktop)

- Header: avatar circular "DE" (Don Esteban) + nombre + badge "Propietario"
- Lista de mensajes con scroll interno (`max-h-96 overflow-y-auto`)
- Cada mensaje de Don Esteban tiene efecto de tipeo (igual que Chigui, 18ms/char)
- Opciones de respuesta aparecen como botones al terminar de escribir el último mensaje de la fase
- **Overlay de bloqueo:** mientras `videoIniciado === false`, muestra semitransparente con `🔒 Inicia el video para comenzar`

### Chigui flotante

`<Chigui zonaId="zona1" momentoId="m1" contexto="bienvenida" minimizable />` posicionado `fixed bottom-20 right-4 z-50 max-w-xs`. Se monta al cargar la página, independiente del estado del chat.

---

## Hook `useChatEsteban`

### Estado interno

```ts
type FaseChat = 'bloqueado' | 'intro' | 'ronda1' | 'espera' | 'ronda2' | 'completado'

interface MensajeChat {
  id: string
  autor: 'esteban' | 'aprendiz'
  texto: string
}
```

### Script completo

**Fase `intro` — automática al desbloquear (video iniciado):**
1. *"Buenas… me alegra que hayas venido. Soy Esteban Ríos, dueño de El Porvenir."*
2. *"La finca está pasando por un momento difícil. El ganado está flaco, la producción bajó, y el banco me está apretando."*

→ Transición a `ronda1` (aparecen opciones)

**Ronda 1 — sin consecuencia:**

| ID | Texto visible |
|----|---------------|
| `r1_a` | "Don Esteban, cuente conmigo." |
| `r1_b` | "¿Cuánto tiempo tenemos?" |

Respuesta de Don Esteban si `r1_a`: *"Eso es lo que necesitaba escuchar."*  
Respuesta de Don Esteban si `r1_b`: *"Poco. Por eso necesito alguien que entienda esto rápido."*

→ Transición a `espera`

**Fase `espera`:**
3. *"Lo que más me preocupa es que no sé bien qué está fallando. Necesito alguien que me ayude a ver la finca con ojos frescos."*
4. *"Pero antes de empezar… ¿cómo prefiere trabajar usted?"*

→ Transición a `ronda2` (aparecen opciones)

**Ronda 2 — con consecuencia:**

| ID | Texto visible | `decisionM1` |
|----|---------------|--------------|
| `r2_a` | "Primero observo todo sin tocar nada, luego hablo." | `'observador'` |
| `r2_b` | "Me gusta preguntar a todos desde el primer día." | `'comunicador'` |

Mensaje final de Don Esteban (igual para ambas):  
*"Bien. Entonces empecemos. La finca lo espera."*

→ Transición a `completado`

### Efecto de tipeo entre mensajes

Delay escalonado: 800ms entre cada mensaje de Don Esteban para simular conversación natural. Las opciones de respuesta aparecen 400ms después de terminar de escribir el último mensaje de la fase.

### API del hook

```ts
// Entrada
useChatEsteban(videoIniciado: boolean)

// Salida
return {
  mensajes,          // MensajeChat[]
  fase,              // FaseChat
  opcionesActuales,  // { id: string; texto: string }[] | null
  handleEleccion,    // (opcionId: string) => void
  eleccionFinal,     // string | null
}
```

Internamente: `useEffect(() => { if (videoIniciado && fase === 'bloqueado') iniciarIntro() }, [videoIniciado])`

---

## Cambios en tipos

`frontend/src/types/index.ts` — **no se modifica** `ProgresoAprendiz`. Las decisiones narrativas son estado de UI separado, no parte del progreso académico.

---

## Cambios en ProgresoContext

`decisionesNarrativas` vive como estado independiente en el provider (igual que `xpTotal` e `insignias`), porque `progreso` puede ser `null` al iniciar sesión.

Agregar a la interfaz:

```ts
decisionesNarrativas: Partial<Record<MomentoId, string>>
guardarDecisionNarrativa: (momentoId: MomentoId, valor: string) => void
```

Implementación: `useState<Partial<Record<MomentoId, string>>>({})` + setter que hace merge.

Al completar M1: `guardarDecisionNarrativa('m1', eleccionFinal)` + `agregarXP({ cantidad: 15, motivo: 'Misión aceptada — El Porvenir' })` + `completarMomento('zona1', 'm1')`.

---

## Cambios en Chigui.tsx

Agregar en `DIALOGOS.zona2.m1`:

```ts
{ id: 'bienvenida_observador', tipo: 'info',
  texto: 'Veo que eres de los que primero miran antes de actuar. Eso es sabiduría. Aquí cada detalle cuenta.' },
{ id: 'bienvenida_comunicador', tipo: 'info',
  texto: 'Tu instinto de hablar con todos es valioso. Las personas de la finca saben cosas que los números no muestran.' },
```

**Fallback:** si `decisionesNarrativas.m1` no existe, M2 usa el diálogo `'bienvenida'` existente.

---

## Condición para avanzar (`puedeAvanzar`)

`fase === 'completado'` — el botón "Siguiente →" en `ZonaLayout` se activa solo al terminar el chat completo.

---

## Comportamiento en móvil

Layout de columna única: banner + video arriba, chat debajo. Chigui minimizada por defecto (`minimizable`, estado inicial minimizado en móvil detectado por `window.innerWidth < 1024`).

---

## Comportamiento si M1 ya fue completado

Si al montar `fase` es `'completado'` (porque `progreso.zonas.zona1.momentosCompletados` incluye `'m1'`), el chat muestra directamente el estado final sin reanimar mensajes. El botón "Siguiente" está activo desde el primer render.
