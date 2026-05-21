export const zone4Narrative = {
  title: 'Ajustando la Finca con Mejora Continua',
  arrival:
    'La finca El Porvenir ya fue diagnosticada, planeada y analizada. Los indicadores muestran problemas que deben corregirse con acciones realistas y sostenibles.',
  donEsteban:
    'Necesito resultados, pero no quiero gastar a ciegas. Propongame mejoras que se puedan ejecutar y medir.',
  technicalNote:
    'Este recurso academico integra referentes generales de ICA, FEDEGAN, AGROSAVIA, SENA y Buenas Practicas Ganaderas. La validacion oficial del plan de mejora queda para una fase institucional posterior.',
}

export const phvaSteps = [
  ['Planear', 'Definir problema, causa raiz, objetivo SMART e indicador.'],
  ['Hacer', 'Ejecutar acciones correctivas y preventivas.'],
  ['Verificar', 'Medir resultados y comparar contra meta.'],
  ['Actuar', 'Ajustar el plan y estandarizar lo que funciono.'],
]

export const protocols = [
  {
    title: 'Microprotocolo de analisis de causa raiz',
    steps: ['Definir problema medible.', 'Separar sintomas de causas.', 'Validar evidencia.', 'Seleccionar causa que explica mayor impacto.'],
  },
  {
    title: 'Microprotocolo de Espina de Pescado',
    steps: ['Ubicar problema en la cabeza.', 'Agrupar causas por categoria.', 'Conectar causas secundarias.', 'Priorizar causas verificables.'],
  },
  {
    title: 'Microprotocolo de los 5 Porques',
    steps: ['Preguntar por que ocurre.', 'Responder con evidencia.', 'Repetir hasta llegar a causa accionable.', 'Evitar culpar personas sin datos.'],
  },
  {
    title: 'Microprotocolo de Plan de Mejora Ganadero',
    steps: ['Definir objetivo SMART.', 'Asignar responsable y plazo.', 'Estimar presupuesto.', 'Definir indicador y meta de seguimiento.'],
  },
]

export const glossary = [
  ['Causa raiz', 'Origen verificable que explica un problema y permite corregirlo.'],
  ['Correctivo', 'Accion para eliminar o reducir un problema existente.'],
  ['Accion preventiva', 'Accion para evitar que el problema vuelva a ocurrir.'],
  ['PHVA', 'Ciclo Planear, Hacer, Verificar y Actuar.'],
  ['Indicador de seguimiento', 'Dato usado para medir avance de la mejora.'],
  ['Meta SMART', 'Meta especifica, medible, alcanzable, relevante y temporal.'],
]

export const quickQuiz = [
  {
    id: 'causa',
    question: 'Que busca el analisis de causa raiz?',
    options: ['Corregir el origen del problema', 'Ocultar indicadores rojos', 'Comprar insumos sin priorizar'],
    answer: 'Corregir el origen del problema',
    feedback: 'Correcto. La mejora efectiva actua sobre causas, no solo sintomas.',
  },
  {
    id: 'phva',
    question: 'Que significa la V del ciclo PHVA?',
    options: ['Verificar', 'Vender', 'Vacunar'],
    answer: 'Verificar',
    feedback: 'Correcto. Verificar implica medir si la accion funciono.',
  },
  {
    id: 'smart',
    question: 'Que debe tener una meta SMART?',
    options: ['Medicion y plazo', 'Solo una intencion general', 'Un gasto sin responsable'],
    answer: 'Medicion y plazo',
    feedback: 'Correcto. Una meta SMART debe poder comprobarse.',
  },
]

export const rootCauseProblem = {
  title: 'Baja ganancia de peso en novillos',
  categories: ['mano de obra', 'metodo', 'material', 'medio ambiente', 'maquinaria'],
  causes: [
    { id: 'rotacion', label: 'falta de rotacion de potreros', category: 'metodo' },
    { id: 'suplementacion', label: 'suplementacion insuficiente', category: 'material' },
    { id: 'sal', label: 'sal mineralizada de baja calidad', category: 'material' },
    { id: 'encharcados', label: 'potreros encharcados', category: 'medio ambiente' },
    { id: 'sombra', label: 'poca sombra', category: 'medio ambiente' },
    { id: 'capacitacion', label: 'falta de capacitacion', category: 'mano de obra' },
  ],
  rootCauseId: 'rotacion',
}

export const priorityProblems = [
  { id: 'mastitis', label: 'mastitis', priority: 'urgente-importante' },
  { id: 'cerca', label: 'cerca rota', priority: 'urgente-importante' },
  { id: 'bebedero', label: 'bebedero contaminado', priority: 'urgente-importante' },
  { id: 'registros', label: 'falta de registros', priority: 'no-urgente-importante' },
  { id: 'maleza', label: 'maleza en potreros', priority: 'no-urgente-importante' },
  { id: 'bodega', label: 'bodega desordenada', priority: 'no-urgente-no-importante' },
]

export const priorityOptions = [
  'urgente-importante',
  'no-urgente-importante',
  'urgente-no-importante',
  'no-urgente-no-importante',
]

export const decisionScenarios = [
  {
    title: 'Resultados inmediatos con bajo costo',
    options: [
      { id: 'foco', label: 'Priorizar agua, rotacion y registros diarios', consequence: 'Recomendado. Bajo costo y alto impacto inicial.', recommended: true },
      { id: 'compras', label: 'Comprar equipos antes de medir causas', consequence: 'Riesgoso. Puede gastar sin resolver el origen.', recommended: false },
      { id: 'aplazar', label: 'Aplazar todo hasta tener mas presupuesto', consequence: 'No atiende riesgos urgentes.', recommended: false },
    ],
  },
  {
    title: 'Resistencia a nueva rutina de ordeño',
    options: [
      { id: 'capacitar', label: 'Capacitar, explicar indicador y hacer seguimiento', consequence: 'Recomendado. Combina cambio cultural con evidencia.', recommended: true },
      { id: 'imponer', label: 'Imponer la rutina sin explicar', consequence: 'Puede generar cumplimiento aparente y baja adopcion.', recommended: false },
      { id: 'renunciar', label: 'Abandonar la mejora', consequence: 'Mantiene el problema sanitario.', recommended: false },
    ],
  },
  {
    title: 'Elegir inversion prioritaria',
    options: [
      { id: 'bebederos', label: 'Reparar bebederos', consequence: 'Recomendado si agua y sanidad son brecha critica.', recommended: true },
      { id: 'picapasto', label: 'Comprar picapasto', consequence: 'Puede ayudar, pero no corrige el riesgo sanitario inmediato.', recommended: false },
      { id: 'suplementacion', label: 'Mejorar suplementacion sin revisar agua', consequence: 'Parcial. La nutricion requiere agua segura y manejo.', recommended: false },
    ],
  },
]

export const rubricRap4 = [
  'Analisis causal',
  'Calidad del plan',
  'Viabilidad',
  'Sustentacion tecnica',
  'Relacion con diagnostico, planeacion y analitica',
]

export const rubricLevels = ['insuficiente', 'basico', 'competente', 'avanzado']
