# Zona 1 — Momento 3: Conceptual ("Conceptos: Inventario Ganadero")

**Fecha:** 2026-05-21
**Proyecto:** LVOGS — Laboratorio Virtual de Operaciones Ganaderas Sostenibles
**Alcance:** Solo M3 de Zona 1. M4–M7 se especifican en docs separados.

---

## Contexto

M3 "Conceptual" consolida el conocimiento teórico necesario para el inventario ganadero. El aprendiz ya recorrió la finca (M2) y conoce los animales visualmente; ahora aprende a clasificarlos formalmente por categoría. La actividad central es un cuestionario mixto de 5 preguntas (4 teóricas + 1 aplicada sobre El Porvenir).

Los videos son recursos opcionales de apoyo — el quiz siempre está disponible sin necesidad de verlos primero.

---

## Archivos a crear / modificar

| Acción | Archivo |
|--------|---------|
| Crear | `frontend/src/pages/zona1/hooks/useCuestionarioM3.ts` |
| Crear | `frontend/src/pages/zona1/Momento3Conceptual.tsx` |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` — reemplazar `MomentoStub num={3}` |

Sin cambios en tipos, contextos ni `Chigui.tsx` (los 4 diálogos de `zona1.m3` ya existen).

---

## Hook `useCuestionarioM3`

### Preguntas (constante interna)

```ts
interface Pregunta {
  id:       string
  texto:    string
  opciones: string[]
  correcta: string
  nota?:    string   // texto contextual opcional (solo q5)
}

const PREGUNTAS: Pregunta[] = [
  {
    id: 'q1',
    texto: '¿Cómo se clasifica una hembra adulta que tiene ternero al pie y está lactando?',
    opciones: ['Vaca horra', 'Vaca parida', 'Novilla de vientre', 'Ternera'],
    correcta: 'Vaca parida',
  },
  {
    id: 'q2',
    texto: '¿Cuál es la categoría de una hembra adulta que NO está lactando ni gestando actualmente?',
    opciones: ['Vaca parida', 'Ternera', 'Vaca horra', 'Novilla de vientre'],
    correcta: 'Vaca horra',
  },
  {
    id: 'q3',
    texto: 'Una hembra joven que aún no ha tenido su primer parto y está destinada a reproducción se llama:',
    opciones: ['Ternera', 'Vaca horra', 'Toro', 'Novilla de vientre'],
    correcta: 'Novilla de vientre',
  },
  {
    id: 'q4',
    texto: '¿Qué diferencia principal tiene un Toro frente a un Novillo de ceba?',
    opciones: [
      'El toro es más pesado',
      'El toro es reproductor (entero); el novillo va a ceba',
      'El novillo tiene cuernos y el toro no',
      'No hay diferencia, son la misma categoría',
    ],
    correcta: 'El toro es reproductor (entero); el novillo va a ceba',
  },
  {
    id: 'q5',
    texto: 'Don Esteban describe a uno de sus animales: "Hembra adulta, sin ternero al pie, lleva 8 meses vacía." ¿Cuál es su categoría?',
    opciones: ['Ternera', 'Novilla de vientre', 'Vaca parida', 'Vaca horra'],
    correcta: 'Vaca horra',
    nota: 'Este animal lo viste en El Porvenir durante el recorrido.',
  },
]
```

### Estado interno

```ts
respuestas: Record<string, string>   // qId → opción elegida | '' (vacío = no respondida)
completado: boolean                   // todas las preguntas tienen respuesta
enviado:    boolean                   // true tras presionar "Ver resultados"
puntaje:    number                    // 0–5, calculado al enviar
```

### API pública

```ts
useCuestionarioM3(yaCompletado?: boolean)
→ {
    preguntas,    // PREGUNTAS (readonly)
    respuestas,
    completado,   // todas respondidas → habilita botón "Ver resultados"
    enviado,      // true → muestra feedback + puntaje
    puntaje,      // 0–5
    xpGanado,     // 10 + puntaje * 2
    responder,    // (qId: string, opcion: string) => void — no-op si enviado
    enviar,       // () => void — calcula puntaje, setEnviado(true)
  }
```

**Si `yaCompletado = true`:** inicializa con `enviado = true`, `respuestas = todas correctas`, `puntaje = 5`. El quiz se muestra en modo lectura (solo resultado, sin poder cambiar).

### Lógica de `xpGanado`

```ts
const xpGanado = 10 + puntaje * 2  // mín 10, máx 20
```

---

## Layout de `Momento3Conceptual`

```tsx
<ZonaLayout
  zonaId="zona1" momentoActual="m3"
  puedeAvanzar={enviado}
  onAnterior={() => navigate('/aprendiz/zona1/m2')}
  onSiguiente={() => navigate('/aprendiz/zona1/m4')}
>
  <div className="space-y-4">

    {/* Banner */}
    <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
      badge "RAP 1 — Diagnóstico"
      h1 "CONCEPTOS: INVENTARIO GANADERO"
      p "Antes de inventariar, necesitás saber qué estás contando."
    </div>

    {/* Grid: quiz + videos */}
    <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">

      {/* Columna izquierda: Quiz — JSX inline en el componente, sin sub-componente separado */}
      <div className="card p-6 space-y-6">
        {/* contenido del quiz — ver sección "Card del quiz" abajo */}
      </div>

      {/* Columna derecha: Videos de apoyo */}
      <div className="space-y-4">
        <h3>📹 Videos de apoyo</h3>
        <VideoPlayer zonaId="zona1" momento="m3" numero={1}
          titulo="Tutorial: Inventario ganadero" />
        <VideoPlayer zonaId="zona1" momento="m3" numero={2}
          titulo="Infraestructura: puntos críticos" />
      </div>
    </div>
  </div>

  {/* Chigui */}
  <Chigui zonaId="zona1" momentoId="m3"
    contexto={chigiuContexto}  {/* ver abajo */}
    minimizable />
</ZonaLayout>
```

**Lógica de `chigiuContexto`:**
```ts
const chigiuContexto = enviado
  ? (puntaje >= 3 ? 'cuestionario_correcto' : 'cuestionario_error')
  : 'inventario'
```

### Card del quiz (JSX inline, no componente separado)

```
Progreso visual: "Pregunta {respondidas} de 5"
Barra fina: width = respondidas/5 * 100%

Por cada pregunta:
  <p className="font-semibold">{pregunta.texto}</p>
  {pregunta.nota && <p className="text-xs text-lvogs-gris italic">{pregunta.nota}</p>}
  
  4 botones de opción:
    Estado antes de enviar:
      - no elegida → borde gris, fondo blanco
      - elegida    → borde verde, fondo sena-verde-claro
    Estado después de enviar:
      - correcta              → borde verde + "✓" (siempre)
      - elegida incorrecta    → borde rojo + "✗"
      - otras incorrectas no elegidas → gris opaco (disabled)
    onClick: responder(pregunta.id, opcion) — no-op si enviado

Separador entre preguntas (border-t border-gray-100)

Botón "Ver resultados →" — visible solo si completado && !enviado
  onClick: enviar()
  className: btn-primary

Panel de resultado — visible solo si enviado:
  "{puntaje} / 5 correctas — +{xpGanado} XP"
  Mensaje contextual:
    5/5   → "¡Perfecto! Estás listo para el inventario real."
    3–4/5 → "¡Bien! Repasá los videos si querés reforzar."
    0–2/5 → "Mirá los videos de apoyo antes de continuar."
  className: card con borde verde si puntaje >= 3, borde amarillo si < 3
```

---

## Completado y XP

`yaCompletado` se deriva en el componente igual que en M1/M2:
```ts
const yaCompletado = progreso?.zonas?.zona1?.momentosCompletados?.includes('m3') ?? false
```

```ts
useEffect(() => {
  if (enviado && !registrado.current && !yaCompletado) {
    registrado.current = true
    agregarXP({ cantidad: xpGanado, motivo: `Conceptos ganaderos: ${puntaje}/5` })
    completarMomento('zona1', 'm3')
  }
}, [enviado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])
```

Sin `guardarDecisionNarrativa` — M3 no produce decisión narrativa.

---

## Comportamiento si M3 ya fue completado

`useCuestionarioM3(true)` inicializa con `enviado = true`, `puntaje = 5`, respuestas todas correctas. El quiz aparece en modo solo lectura. El botón "Siguiente →" activo desde el primer render.
