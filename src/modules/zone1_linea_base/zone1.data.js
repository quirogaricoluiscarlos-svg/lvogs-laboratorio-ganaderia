export const zone1Narrative = {
  farmName: 'El Porvenir',
  title: 'Reconociendo la Finca Modelo',
  arrival:
    'Llegas a la finca El Porvenir como gestor de operaciones ganaderas sostenibles. Don Esteban te recibe preocupado porque necesita una linea base confiable antes de invertir en mejoras.',
  donEsteban:
    'Necesito un informe preliminar en 48 horas. Hay animales sin clasificar, registros incompletos y varios puntos de la finca que no se han revisado bien.',
  technicalNote:
    'Este recurso se desarrolla con fines academicos y toma como referentes generales lineamientos tecnicos y normativos del ICA, FEDEGAN, AGROSAVIA, SENA y Buenas Practicas Ganaderas. La validacion tecnica oficial podra adelantarse en una fase institucional posterior.',
}

export const visibleProblems = [
  {
    id: 'potrero',
    title: 'Potrero deteriorado',
    detail: 'Cobertura irregular, zonas compactadas y baja disponibilidad de forraje.',
  },
  {
    id: 'bebedero',
    title: 'Bebedero sucio',
    detail: 'Agua con sedimentos y riesgo sanitario para el hato.',
  },
  {
    id: 'corral',
    title: 'Corral con fallas',
    detail: 'Tablas flojas y puertas sin cierre seguro.',
  },
  {
    id: 'condicion',
    title: 'Baja condicion corporal',
    detail: 'Animales con perdida visible de estado y necesidad de seguimiento.',
  },
  {
    id: 'registros',
    title: 'Registros incompletos',
    detail: 'Conteos recientes sin soporte y datos productivos fragmentados.',
  },
]

export const missions = [
  'Mision Inventario',
  'Mision Infraestructura',
  'Mision Recursos',
]

export const protocols = [
  {
    title: 'Microprotocolo de Inventario Ganadero Efectivo',
    steps: [
      'Identificar cada animal por ID unico.',
      'Clasificar por categoria productiva y edad aproximada.',
      'Ubicar potrero o lote actual.',
      'Verificar duplicados y animales sin registro.',
    ],
  },
  {
    title: 'Microprotocolo de Evaluacion de Infraestructura',
    steps: [
      'Revisar cercas, corrales, bodegas y puntos de manejo.',
      'Calificar cada elemento como bueno, regular o malo.',
      'Registrar riesgo inmediato y observacion breve.',
      'Priorizar elementos que afecten bienestar y seguridad.',
    ],
  },
  {
    title: 'Microprotocolo de Mapeo de Recursos Naturales y Humanos',
    steps: [
      'Ubicar fuentes de agua y recurso forrajero.',
      'Reconocer personal disponible y responsabilidades.',
      'Relacionar recurso con necesidad productiva.',
      'Documentar brechas para la planeacion.',
    ],
  },
]

export const glossary = [
  ['Inventario', 'Listado verificable de animales con ID, categoria y ubicacion.'],
  ['Carga animal', 'Relacion entre numero de animales y area o recurso disponible.'],
  ['Condicion corporal', 'Estimacion visual del estado nutricional del animal.'],
  ['Potrero', 'Area delimitada para pastoreo o manejo del hato.'],
  ['Infraestructura', 'Elementos fisicos que soportan la operacion ganadera.'],
  ['Recurso forrajero', 'Disponibilidad de pasto o alimento base para el hato.'],
]

export const quickQuiz = [
  {
    id: 'categoria',
    question: 'Que dato permite organizar mejor el inventario ganadero?',
    options: ['Categoria animal', 'Color del porton', 'Nombre del visitante'],
    answer: 'Categoria animal',
    feedback: 'Correcto. La categoria ayuda a interpretar necesidades productivas y sanitarias.',
  },
  {
    id: 'cerca',
    question: 'Que se debe revisar en una cerca perimetral?',
    options: ['Estado y continuidad', 'Marca del vehiculo', 'Hora del almuerzo'],
    answer: 'Estado y continuidad',
    feedback: 'Correcto. Una cerca deficiente afecta seguridad, manejo y bienestar.',
  },
  {
    id: 'carga',
    question: 'Como se expresa la carga animal?',
    options: ['Animales por area o unidad equivalente', 'Litros por minuto', 'Kilometros por viaje'],
    answer: 'Animales por area o unidad equivalente',
    feedback: 'Correcto. La carga animal relaciona hato y recurso disponible.',
  },
]

export const inventoryAnimals = [
  { id: 'EP-001', category: 'vaca parida', paddock: 'Potrero Norte' },
  { id: 'EP-002', category: 'vaca seca', paddock: 'Potrero Norte' },
  { id: 'EP-003', category: 'novilla', paddock: 'Potrero Este' },
  { id: 'EP-004', category: 'toro', paddock: 'Corral manejo' },
  { id: 'EP-005', category: 'novillo', paddock: 'Potrero Sur' },
  { id: 'EP-006', category: 'ternero', paddock: 'Potrero Norte' },
]

export const herdGameAnimals = [
  { id: 'HG-101', clue: 'Hembra adulta con cria al pie', category: 'vaca parida' },
  { id: 'HG-102', clue: 'Hembra adulta sin cria y sin lactancia', category: 'vaca seca' },
  { id: 'HG-103', clue: 'Hembra joven sin primer parto', category: 'novilla' },
  { id: 'HG-104', clue: 'Macho reproductor adulto', category: 'toro' },
  { id: 'HG-105', clue: 'Macho joven para levante o ceba', category: 'novillo' },
  { id: 'HG-106', clue: 'Cria joven dependiente', category: 'ternero' },
  { id: 'HG-107', clue: 'Hembra adulta lactante', category: 'vaca parida' },
  { id: 'HG-108', clue: 'Macho adulto usado para monta', category: 'toro' },
]

export const animalCategories = [
  'vaca parida',
  'vaca seca',
  'novilla',
  'toro',
  'novillo',
  'ternero',
]

export const infrastructureItems = [
  'cercas',
  'corral',
  'bodega',
  'fuente de agua',
  'comederos',
  'saladeros',
]

export const decisionScenario = {
  title: 'Registros extraviados',
  options: [
    {
      id: 'conteo',
      label: 'Repetir conteo completo',
      consequence:
        'Decision recomendada. Toma mas tiempo, pero reduce errores y permite reconstruir la linea base.',
      recommended: true,
    },
    {
      id: 'historicos',
      label: 'Revisar registros historicos',
      consequence:
        'Es util como apoyo, pero no reemplaza la verificacion actual del hato.',
      recommended: false,
    },
    {
      id: 'asumir',
      label: 'Asumir el dato actual',
      consequence:
        'Riesgoso. Puede producir decisiones de planeacion sobre informacion incorrecta.',
      recommended: false,
    },
  ],
}

export const criticalEvent = {
  title: 'Informe preliminar en 48 horas',
  prompt: 'Don Esteban solicita un informe preliminar. Que priorizas primero?',
  options: [
    {
      id: 'inventario-agua',
      label: 'Inventario y agua',
      consequence:
        'Prioridad recomendada. Inventario y agua sostienen las decisiones urgentes de manejo.',
      recommended: true,
    },
    {
      id: 'presupuesto',
      label: 'Presupuesto de reparaciones',
      consequence:
        'Importante, pero debe apoyarse en un diagnostico inicial verificable.',
      recommended: false,
    },
    {
      id: 'trabajadores',
      label: 'Listado de trabajadores',
      consequence:
        'Necesario para la planeacion, pero no resuelve la brecha critica de linea base.',
      recommended: false,
    },
  ],
}

export const rubricRap1 = [
  'Completitud del inventario',
  'Evaluacion de infraestructura',
  'Mapeo de recursos',
  'Justificacion diagnostica',
]

export const rubricLevels = ['insuficiente', 'basico', 'competente', 'avanzado']
