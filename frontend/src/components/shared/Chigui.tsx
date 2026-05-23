import { useState, useEffect } from 'react'
import type { ZonaId, MomentoId } from '@/types'

// ---- Tipos ----
export interface DialogoChigui {
  id: string
  texto: string
  tipo?: 'info' | 'alerta' | 'felicitacion' | 'pregunta' | 'cierre'
  opciones?: { texto: string; respuesta: string }[]
}

interface ChiguiProps {
  zonaId: ZonaId
  momentoId: MomentoId
  contexto?: string            // clave para seleccionar diálogo específico
  mensaje?: string             // mensaje directo (override del árbol)
  tipo?: DialogoChigui['tipo']
  minimizable?: boolean
  onRespuesta?: (respuesta: string) => void
  className?: string
}

// ---- Diálogos por zona/momento ----
const DIALOGOS: Record<string, Record<string, DialogoChigui[]>> = {
  zona1: {
    m1: [
      { id: 'bienvenida', tipo: 'info',
        texto: '¡Hola! Soy Chigui, tu mediador. La finca "El Porvenir" necesita tu ayuda. ¿Listo para comenzar el diagnóstico?' },
      { id: 'inicio', tipo: 'info',
        texto: 'Observa bien cada rincón de la finca. Los problemas están ahí, solo hay que encontrarlos.' },
    ],
    m2: [
      { id: 'ods', tipo: 'info',
        texto: 'El diagnóstico no es solo contar animales — es entender el sistema completo. Cada dato que recojas hoy mejorará la finca mañana.' },
    ],
    m3: [
      { id: 'inventario', tipo: 'info',
        texto: 'Recuerda: clasifica cada animal por categoría. Una vaca con ternero al pie es "vaca parida", no solo "vaca".' },
      { id: 'error_categoria', tipo: 'alerta',
        texto: 'Esa clasificación no es correcta. Observa bien el animal: ¿tiene ubre? ¿está lactando? Eso define su categoría.' },
      { id: 'cuestionario_correcto', tipo: 'felicitacion',
        texto: '¡Correcto! Estás aprendiendo a leer el hato. Sigue así.' },
      { id: 'cuestionario_error', tipo: 'alerta',
        texto: 'No te preocupes, el error es parte del aprendizaje. Revisa el microprotocolo de inventario y vuelve a intentarlo.' },
    ],
    m4: [
      { id: 'simulador_inicio', tipo: 'info',
        texto: 'Haz clic en cada potrero del mapa para ver los animales que hay. Arrástralos a la tabla de inventario según su categoría.' },
      { id: 'animales_faltantes', tipo: 'alerta',
        texto: 'Faltan animales en el conteo. Sugiero revisar el potrero "El Recuerdo" — ahí suelen estar los novillos.' },
      { id: 'sin_agua', tipo: 'alerta',
        texto: '¡Espera! No has inspeccionado los bebederos. Sin agua, no hay ganado sano. Completa ese ítem antes de continuar.' },
      { id: 'juego_bien', tipo: 'felicitacion',
        texto: '¡Excelente clasificación! Ese toro es inconfundible. Vas muy bien.' },
      { id: 'juego_mal', tipo: 'alerta',
        texto: 'Fíjate mejor: un toro tiene cornamenta y no tiene ubre. La condición corporal también ayuda a identificarlos.' },
    ],
    m5: [
      { id: 'decision1_a', tipo: 'felicitacion',
        texto: 'Excelente criterio. Repetir el conteo toma tiempo, pero garantiza datos confiables. Un error pequeño hoy puede ser un problema grande en la Zona 3.' },
      { id: 'decision1_c', tipo: 'alerta',
        texto: 'Asumir datos sin verificar es riesgoso. Más adelante en el análisis, esa inconsistencia aparecerá y será difícil de corregir.' },
      { id: 'prioridad_agua', tipo: 'felicitacion',
        texto: 'Correcto. El agua y los animales son la base de todo. Sin eso, ninguna planeación tiene sentido. Has ganado +25 XP por criterio técnico.' },
    ],
    m6: [
      { id: 'evidencia_lista', tipo: 'info',
        texto: 'Tu diagnóstico se ha guardado automáticamente en el Plan Integral. Revisa las conclusiones antes de enviarlo.' },
    ],
    m7: [
      { id: 'cierre', tipo: 'cierre',
        texto: 'Has sentado las bases. ¡Excelente trabajo! Ahora sabes lo que hay en la finca. La Zona 2 te espera para planificar el futuro.' },
    ],
  },
  zona2: {
    m1: [
      { id: 'bienvenida', tipo: 'info',
        texto: 'Bienvenido a la Zona de Planeación. Recuerda: no te asustes con los números. Piensa en cada peso como una inversión, no un gasto.' },
      { id: 'bienvenida_observador', tipo: 'info',
        texto: 'Veo que eres de los que primero miran antes de actuar. Eso es sabiduría. Aquí cada detalle cuenta.' },
      { id: 'bienvenida_comunicador', tipo: 'info',
        texto: 'Tu instinto de hablar con todos es valioso. Las personas de la finca saben cosas que los números no muestran.' },
    ],
    m4: [
      { id: 'presupuesto_deficit', tipo: 'alerta',
        texto: 'Tranquilo, el déficit es común en ganadería. Busca recortar lo no esencial o ajusta los ingresos proyectados.' },
      { id: 'proveedor', tipo: 'info',
        texto: 'A veces lo barato sale caro. El probiótico puede mejorar la conversión alimenticia hasta un 5%. Haz los números antes de decidir.' },
      { id: 'calendario_conflicto', tipo: 'alerta',
        texto: 'Ojo: la vacuna de aftosa requiere que los animales no se muevan en 30 días si van a sacrificio. Ajusta las fechas.' },
    ],
    m5: [
      { id: 'alza_sostenible', tipo: 'felicitacion',
        texto: 'La opción de pasto de corte es la más sostenible. Requiere inversión inicial, pero a partir del mes 2 el ahorro compensa.' },
    ],
    m7: [
      { id: 'cierre', tipo: 'cierre',
        texto: 'Con este plan, la finca tiene rumbo. Ahora veremos cómo se comportan esos números en la realidad. ¡Zona 3 desbloqueada!' },
    ],
  },
  zona3: {
    m1: [
      { id: 'bienvenida', tipo: 'info',
        texto: 'Los números no mienten. Un indicador aislado no dice mucho — míralos siempre en conjunto.' },
    ],
    m4: [
      { id: 'grafico_error', tipo: 'alerta',
        texto: '¡Buen ojo! Los gráficos que empiezan en valores distintos a cero son engañosos. Siempre verifica los ejes.' },
      { id: 'mortalidad_alta', tipo: 'alerta',
        texto: 'Si la mortalidad es alta y la ganancia de peso es baja al mismo tiempo, probablemente hay un problema nutricional o sanitario subyacente.' },
    ],
    m7: [
      { id: 'cierre', tipo: 'cierre',
        texto: 'Has demostrado que sabes leer la finca. Los números hablan — ahora toca ajustar el rumbo en la Zona 4.' },
    ],
  },
  zona4: {
    m1: [
      { id: 'bienvenida', tipo: 'info',
        texto: 'Antes de corregir, hay que entender por qué falló. La espina de pescado es tu mejor herramienta hoy.' },
    ],
    m4: [
      { id: 'priorizar', tipo: 'info',
        texto: 'No intentes arreglarlo todo de una vez. Prioriza lo que más impacto tenga con los recursos disponibles.' },
      { id: 'resistencia', tipo: 'info',
        texto: 'El cambio de hábitos en el personal requiere paciencia y capacitación, no imposición. Los incentivos funcionan mejor.' },
    ],
    m5: [
      { id: 'negociacion', tipo: 'info',
        texto: 'Don Esteban puede estar impaciente, pero un buen gestor negocia con datos. Muéstrale el costo de no actuar.' },
    ],
    m7: [
      { id: 'cierre', tipo: 'cierre',
        texto: '¡Felicidades, Gestor! Has completado el ciclo completo. Tu Plan Integral está listo. ¡Estoy muy orgulloso de ti!' },
    ],
  },
}

// Íconos y colores por tipo
const TIPO_CONFIG = {
  info:         { bg: 'bg-lvogs-azul-claro',   border: 'border-lvogs-azul',   icono: '💬' },
  alerta:       { bg: 'bg-yellow-50',           border: 'border-yellow-300',   icono: '⚠️' },
  felicitacion: { bg: 'bg-sena-verde-claro',    border: 'border-sena-verde',   icono: '🎉' },
  pregunta:     { bg: 'bg-lvogs-tierra-claro',  border: 'border-lvogs-tierra', icono: '🤔' },
  cierre:       { bg: 'bg-yellow-50',           border: 'border-yellow-400',   icono: '⭐' },
}

export default function Chigui({
  zonaId,
  momentoId,
  contexto,
  mensaje,
  tipo = 'info',
  minimizable = true,
  onRespuesta,
  className = '',
}: ChiguiProps) {
  const [minimizado, setMinimizado] = useState(false)
  const [visible, setVisible]       = useState(false)
  const [textoActual, setTextoActual] = useState('')

  // Seleccionar diálogo
  const dialogos = DIALOGOS[zonaId]?.[momentoId] ?? []
  const dialogo  = contexto
    ? dialogos.find(d => d.id === contexto)
    : dialogos[0]

  const textoFinal = mensaje ?? dialogo?.texto ?? '¿En qué puedo ayudarte?'
  const tipoFinal  = tipo ?? dialogo?.tipo ?? 'info'
  const cfg        = TIPO_CONFIG[tipoFinal]

  // Efecto de escritura
  useEffect(() => {
    setVisible(false)
    setTextoActual('')
    const timer = setTimeout(() => {
      setVisible(true)
      let i = 0
      const intervalo = setInterval(() => {
        setTextoActual(textoFinal.slice(0, i + 1))
        i++
        if (i >= textoFinal.length) clearInterval(intervalo)
      }, 18)
      return () => clearInterval(intervalo)
    }, 300)
    return () => clearTimeout(timer)
  }, [textoFinal])

  if (!visible) return null

  return (
    <div className={`animate-fade-in ${className}`}>
      <div className={`rounded-xl border ${cfg.bg} ${cfg.border} p-4
                       transition-all duration-300 ${minimizado ? 'py-2' : ''}`}>

        {/* Header con avatar */}
        <div className="flex items-center gap-3 mb-2">
          {/* Avatar Chigui */}
          <div className="w-10 h-10 bg-sena-verde rounded-full flex items-center
                          justify-center text-white font-bold text-sm flex-shrink-0
                          shadow-sm">
            Ch
          </div>

          <div className="flex-1">
            <span className="font-semibold text-sm text-gray-800">Chigui</span>
            <span className="text-xs text-lvogs-gris ml-2">Mediador pedagógico</span>
          </div>

          {/* Icono tipo */}
          <span className="text-lg" aria-hidden="true">{cfg.icono}</span>

          {/* Botón minimizar */}
          {minimizable && (
            <button
              onClick={() => setMinimizado(m => !m)}
              className="text-lvogs-gris hover:text-gray-600 text-xs p-1 rounded
                         hover:bg-white/50 transition-colors"
              aria-label={minimizado ? 'Expandir' : 'Minimizar'}
            >
              {minimizado ? '▼' : '▲'}
            </button>
          )}
        </div>

        {/* Texto con efecto de escritura */}
        {!minimizado && (
          <div className="ml-13 pl-1">
            <p className="text-sm text-gray-700 leading-relaxed">
              {textoActual}
              {textoActual.length < textoFinal.length && (
                <span className="inline-block w-0.5 h-4 bg-sena-verde ml-0.5
                                 animate-pulse align-middle" />
              )}
            </p>

            {/* Opciones de respuesta */}
            {dialogo?.opciones && textoActual.length >= textoFinal.length && (
              <div className="flex flex-wrap gap-2 mt-3">
                {dialogo.opciones.map(op => (
                  <button
                    key={op.texto}
                    onClick={() => onRespuesta?.(op.respuesta)}
                    className="text-xs bg-white border border-gray-200 rounded-lg
                               px-3 py-1.5 hover:bg-sena-verde-claro hover:border-sena-verde
                               transition-colors text-gray-700"
                  >
                    {op.texto}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// Hook para controlar Chigui desde cualquier componente
export function useChigui() {
  const [config, setConfig] = useState<{
    contexto?: string
    mensaje?: string
    tipo?: DialogoChigui['tipo']
  }>({})

  const decir = (mensaje: string, tipo: DialogoChigui['tipo'] = 'info') => {
    setConfig({ mensaje, tipo })
  }

  const felicitar = (mensaje: string) => decir(mensaje, 'felicitacion')
  const alertar   = (mensaje: string) => decir(mensaje, 'alerta')
  const cerrar    = (mensaje: string) => decir(mensaje, 'cierre')

  return { config, decir, felicitar, alertar, cerrar }
}
