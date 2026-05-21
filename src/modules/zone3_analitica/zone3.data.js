export const zone3Narrative = {
  title: 'Leyendo los Datos del Hato',
  arrival:
    'Don Esteban compara dos fincas con la misma inversion: una mejora cada ciclo y la otra repite errores. La diferencia no esta en gastar mas, sino en medir, analizar y ajustar.',
  donEsteban:
    'Ya invertimos y planeamos. Ahora necesito saber si vamos bien, donde estamos perdiendo y que indicador nos avisa primero.',
  technicalNote:
    'Este recurso academico usa indicadores ganaderos basicos con fines formativos. La validacion tecnica oficial de metas, rangos y umbrales debe realizarse en una fase institucional posterior con referentes ICA, FEDEGAN, AGROSAVIA, SENA y Buenas Practicas Ganaderas.',
}

export const indicatorPanel = [
  ['Natalidad', 'verde', 'Meta cumplida'],
  ['Mortalidad terneros', 'rojo', 'Supera el umbral'],
  ['Ganancia diaria', 'amarillo', 'Tendencia en caida'],
  ['Margen', 'verde', 'Resultado positivo'],
]

export const keyIndicators = [
  'natalidad',
  'mortalidad',
  'mortalidad de terneros',
  'ganancia diaria de peso',
  'carga animal',
  'costo por kilo producido',
  'produccion de leche',
  'margen',
]

export const protocols = [
  {
    title: 'Microprotocolo de calculo de indicadores productivos',
    steps: [
      'Verificar datos de entrada antes de calcular.',
      'Aplicar la formula correcta para cada indicador.',
      'Registrar periodo, lote y fuente del dato.',
      'Comparar contra meta o umbral definido.',
    ],
  },
  {
    title: 'Microprotocolo de analisis meta vs real',
    steps: [
      'Definir meta tecnica antes de interpretar.',
      'Calcular variacion: real - meta.',
      'Clasificar resultado en verde, amarillo o rojo.',
      'Relacionar desviaciones con causas probables.',
    ],
  },
]

export const formulas = [
  'Natalidad = nacidos vivos / total vacas * 100',
  'Mortalidad = muertes / inventario inicial * 100',
  'Ganancia diaria = (peso final - peso inicial) / dias',
  'Variacion = real - meta',
]

export const glossary = [
  ['Indicador', 'Medida que resume el comportamiento de un proceso productivo.'],
  ['Meta', 'Valor esperado para comparar el resultado real.'],
  ['Desviacion', 'Diferencia entre resultado real y meta.'],
  ['Tendencia', 'Direccion del comportamiento en el tiempo.'],
  ['Dashboard', 'Panel que organiza indicadores clave para decidir.'],
  ['Costo unitario', 'Costo necesario para producir una unidad de resultado.'],
]

export const quickQuiz = [
  {
    id: 'natalidad',
    question: 'Que datos necesitas para calcular natalidad?',
    options: ['Nacidos vivos y total de vacas', 'Solo litros de leche', 'Costo de concentrado'],
    answer: 'Nacidos vivos y total de vacas',
    feedback: 'Correcto. Natalidad relaciona nacidos vivos con total de vacas.',
  },
  {
    id: 'variacion',
    question: 'Como se calcula la variacion frente a una meta?',
    options: ['Real - meta', 'Meta / potrero', 'Costo + margen'],
    answer: 'Real - meta',
    feedback: 'Correcto. La variacion permite ver desviaciones.',
  },
  {
    id: 'dashboard',
    question: 'Para que sirve un dashboard ganadero?',
    options: ['Priorizar decisiones con indicadores', 'Reemplazar el inventario', 'Ocultar resultados rojos'],
    answer: 'Priorizar decisiones con indicadores',
    feedback: 'Correcto. Un dashboard bien configurado orienta decisiones.',
  },
]

export const demoMetrics = {
  initialInventory: 120,
  cows: 68,
  liveBirths: 51,
  deaths: 5,
  calfDeaths: 7,
  calves: 51,
  initialWeight: 280,
  finalWeight: 326,
  days: 92,
  milkLiters: 18200,
  totalCosts: 42700000,
  kilosProduced: 5520,
  income: 53600000,
}

export const indicatorTargets = {
  natality: { green: 75, yellow: 68 },
  mortality: { green: 3, yellow: 5 },
  dailyGain: { green: 0.55, yellow: 0.45 },
  costPerKilo: { green: 7200, yellow: 8200 },
  margin: { green: 9000000, yellow: 5000000 },
}

export const detectiveCases = [
  {
    id: 'grafico',
    title: 'Grafico engañoso',
    clue: 'El eje vertical inicia en 98 y hace parecer enorme un cambio de 2 puntos.',
    answer: 'escala alterada',
    options: ['escala alterada', 'dato completo', 'meta clara'],
  },
  {
    id: 'suma',
    title: 'Suma mal calculada',
    clue: 'El reporte suma 18 + 21 + 16 como 62.',
    answer: 'error aritmetico',
    options: ['error aritmetico', 'tendencia estable', 'indicador positivo'],
  },
  {
    id: 'incompleto',
    title: 'Indicador incompleto',
    clue: 'Se reporta mortalidad sin inventario inicial.',
    answer: 'falta denominador',
    options: ['falta denominador', 'meta cumplida', 'grafico correcto'],
  },
]

export const dashboardIndicatorOptions = [
  'Natalidad',
  'Mortalidad',
  'Mortalidad de terneros',
  'Ganancia diaria de peso',
  'Costo por kilo producido',
  'Produccion de leche',
  'Margen',
]

export const analyticsScenarios = [
  {
    title: 'Mortalidad de terneros supera el umbral',
    options: [
      {
        id: 'necropsia',
        label: 'Necropsia virtual',
        consequence: 'Recomendado como primer analisis tecnico para identificar causa probable.',
        recommended: true,
      },
      {
        id: 'tratamiento',
        label: 'Tratamiento general',
        consequence: 'Puede ocultar la causa si no se confirma el origen del problema.',
        recommended: false,
      },
      {
        id: 'registros',
        label: 'Revisar registros y entrevistar al vaquero',
        consequence: 'Complementa el analisis, pero debe ir junto con revision tecnica del caso.',
        recommended: false,
      },
    ],
  },
  {
    title: 'Brote de mastitis',
    options: [
      {
        id: 'aislar',
        label: 'Aislar casos, revisar rutina de ordeño y registrar tratamientos',
        consequence: 'Recomendado. Protege calidad de leche y permite seguimiento.',
        recommended: true,
      },
      {
        id: 'esperar',
        label: 'Esperar al siguiente ordeño',
        consequence: 'Riesgoso. Puede aumentar contagios y perdidas.',
        recommended: false,
      },
      {
        id: 'descartar',
        label: 'Descartar animales sin diagnostico',
        consequence: 'Medida extrema sin informacion suficiente.',
        recommended: false,
      },
    ],
  },
  {
    title: 'Ganancia de peso en caida',
    options: [
      {
        id: 'tendencia',
        label: 'Comparar tendencia, oferta forrajera y cambios de dieta',
        consequence: 'Recomendado. La tendencia debe relacionarse con recursos y manejo.',
        recommended: true,
      },
      {
        id: 'ignorar',
        label: 'Ignorar porque el promedio anual sigue positivo',
        consequence: 'Riesgoso. Un promedio puede ocultar una caida reciente.',
        recommended: false,
      },
      {
        id: 'comprar',
        label: 'Comprar concentrado sin analizar causa',
        consequence: 'Puede aumentar costos sin corregir el origen.',
        recommended: false,
      },
    ],
  },
]

export const rubricRap3 = [
  'Precision de calculo',
  'Interpretacion',
  'Calidad de graficos o dashboard',
  'Relacion entre indicadores',
  'Conclusiones basadas en datos',
]

export const rubricLevels = ['insuficiente', 'basico', 'competente', 'avanzado']
