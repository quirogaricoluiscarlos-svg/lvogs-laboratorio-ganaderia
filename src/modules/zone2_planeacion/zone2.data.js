export const zone2Narrative = {
  title: 'Planeando la Produccion Sostenible',
  arrival:
    'Con la linea base de El Porvenir lista, Don Esteban pide convertir el diagnostico en un plan operativo realista para los proximos 90 dias.',
  donEsteban:
    'Ya sabemos que hay fallas. Ahora necesito saber que hacemos primero, cuanto cuesta y como protegemos la produccion si cambia el clima.',
  technicalNote:
    'Este recurso academico toma referentes generales de ICA, FEDEGAN, AGROSAVIA, SENA y Buenas Practicas Ganaderas. La validacion oficial de planes sanitarios, reproductivos y financieros queda para una fase institucional posterior.',
}

export const planningRisks = [
  ['Presupuesto limitado', 'No todas las reparaciones pueden ejecutarse al mismo tiempo.'],
  ['Agua vulnerable', 'La fuente de agua requiere limpieza y monitoreo sanitario.'],
  ['Reproduccion desordenada', 'No hay calendario claro para servicios, partos y descartes.'],
  ['Sanidad reactiva', 'Las actividades sanitarias se hacen cuando aparece el problema.'],
]

export const protocols = [
  {
    title: 'Microprotocolo de Presupuesto Operativo',
    steps: [
      'Separar costos urgentes, preventivos y de mejora.',
      'Priorizar acciones que protejan agua, sanidad y alimentacion.',
      'Comparar costo, impacto y tiempo de ejecucion.',
      'Reservar un margen para contingencias climaticas o de mercado.',
    ],
  },
  {
    title: 'Microprotocolo de Sanidad Preventiva',
    steps: [
      'Programar vacunacion y desparasitacion segun calendario tecnico local.',
      'Registrar responsable, fecha y lote intervenido.',
      'Verificar agua, saladeros y bioseguridad antes de mover animales.',
      'Documentar eventos y tratamientos aplicados.',
    ],
  },
  {
    title: 'Microprotocolo de Planeacion Reproductiva',
    steps: [
      'Identificar hembras aptas y condicion corporal.',
      'Definir ventanas de servicio y seguimiento.',
      'Programar diagnostico reproductivo.',
      'Relacionar reproduccion con disponibilidad forrajera y presupuesto.',
    ],
  },
]

export const quickQuiz = [
  {
    id: 'presupuesto',
    question: 'Que debe priorizar un presupuesto operativo inicial?',
    options: ['Acciones criticas de mayor impacto', 'Compras sin diagnostico', 'Solo gastos administrativos'],
    answer: 'Acciones criticas de mayor impacto',
    feedback: 'Correcto. El presupuesto debe responder a riesgos reales de la linea base.',
  },
  {
    id: 'sanidad',
    question: 'Que caracteriza un calendario sanitario preventivo?',
    options: ['Fechas, responsable y actividad', 'Solo una lista de sintomas', 'Un registro sin lote'],
    answer: 'Fechas, responsable y actividad',
    feedback: 'Correcto. La trazabilidad permite seguimiento y control.',
  },
  {
    id: 'reproduccion',
    question: 'Que condicion debe revisarse antes de programar servicios?',
    options: ['Condicion corporal', 'Color del potrero', 'Precio del porton'],
    answer: 'Condicion corporal',
    feedback: 'Correcto. La reproduccion debe alinearse con estado animal y recursos.',
  },
]

export const budgetItems = [
  { id: 'agua', name: 'Limpieza y proteccion de fuente de agua', cost: 900000, impact: 5 },
  { id: 'cercas', name: 'Reparacion prioritaria de cercas', cost: 1200000, impact: 4 },
  { id: 'sanidad', name: 'Plan sanitario preventivo', cost: 750000, impact: 5 },
  { id: 'forraje', name: 'Recuperacion de potrero critico', cost: 1500000, impact: 4 },
  { id: 'registros', name: 'Formatos y tablero de registros', cost: 350000, impact: 3 },
  { id: 'bodega', name: 'Ordenamiento de bodega', cost: 500000, impact: 2 },
]

export const financeGameItems = [
  { id: 'vacunas', name: 'Vacunas y desparasitantes', cost: 650000, value: 5 },
  { id: 'concentrado', name: 'Concentrado emergencia', cost: 1100000, value: 3 },
  { id: 'agua', name: 'Mantenimiento bebedero', cost: 450000, value: 5 },
  { id: 'corral', name: 'Reparacion corral', cost: 900000, value: 4 },
  { id: 'software', name: 'Aplicacion de registros premium', cost: 800000, value: 2 },
  { id: 'semilla', name: 'Semilla forrajera', cost: 700000, value: 4 },
]

export const sanitaryActivities = [
  'Vacunacion clostridial',
  'Desparasitacion',
  'Revision de pezuñas',
  'Limpieza de bebederos',
  'Control de ectoparasitos',
]

export const workOrderTemplates = [
  'Reparar cercas del potrero Norte',
  'Limpiar y proteger fuente de agua',
  'Actualizar registros reproductivos',
  'Comprar insumos sanitarios',
]

export const decisionScenario = {
  title: 'Alza del concentrado',
  options: [
    {
      id: 'forraje',
      label: 'Ajustar dieta con recurso forrajero y compra parcial',
      consequence: 'Recomendado. Reduce presion financiera sin descuidar nutricion.',
      recommended: true,
    },
    {
      id: 'comprar',
      label: 'Comprar el mismo volumen pese al alza',
      consequence: 'Puede sostener corto plazo, pero compromete presupuesto de sanidad y reparaciones.',
      recommended: false,
    },
    {
      id: 'suspender',
      label: 'Suspender concentrado sin alternativa',
      consequence: 'Riesgoso. Puede afectar condicion corporal y reproduccion.',
      recommended: false,
    },
  ],
}

export const climateEvent = {
  title: 'Lluvias adelantadas',
  prompt: 'Las lluvias se adelantan dos semanas. Que ajuste haces primero?',
  options: [
    {
      id: 'drenajes',
      label: 'Reprogramar potreros y revisar drenajes',
      consequence: 'Recomendado. Protege suelo, forraje y movilidad del hato.',
      recommended: true,
    },
    {
      id: 'ignorar',
      label: 'Mantener calendario sin cambios',
      consequence: 'Riesgoso. La planeacion debe adaptarse a clima y disponibilidad forrajera.',
      recommended: false,
    },
    {
      id: 'compras',
      label: 'Comprar todos los insumos inmediatamente',
      consequence: 'Puede ser costoso sin priorizacion ni verificacion de necesidades.',
      recommended: false,
    },
  ],
}

export const supplierDecision = {
  title: 'Decision de proveedores',
  options: [
    {
      id: 'balance',
      label: 'Proveedor con calidad, entrega verificable y precio medio',
      consequence: 'Recomendado. Equilibra riesgo, continuidad y costo.',
      recommended: true,
    },
    {
      id: 'barato',
      label: 'Proveedor mas barato sin soporte tecnico',
      consequence: 'Ahorra al inicio, pero aumenta riesgo operativo.',
      recommended: false,
    },
    {
      id: 'premium',
      label: 'Proveedor mas costoso sin comparar impacto',
      consequence: 'Puede consumir presupuesto sin demostrar mayor beneficio.',
      recommended: false,
    },
  ],
}

export const rubricRap2 = [
  'Coherencia del presupuesto',
  'Programacion sanitaria',
  'Planeacion reproductiva',
  'Justificacion de prioridades',
]

export const rubricLevels = ['insuficiente', 'basico', 'competente', 'avanzado']
