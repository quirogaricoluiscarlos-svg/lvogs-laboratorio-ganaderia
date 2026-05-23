import type { NivelExperiencia, InsigniaId, ZonaId } from '@/types'

export interface EvidenciaDemo {
  zonaId: ZonaId
  texto: string
}

export interface AprendizDemo {
  id: string
  nombres: string
  apellidos: string
  email: string
  documento: string
  xpTotal: number
  nivel: NivelExperiencia
  insignias: InsigniaId[]
  zonasCompletadas: ZonaId[]
  evidencias: EvidenciaDemo[]
}

export const FICHA_DEMO = {
  codigo: 'DEMO-2025',
  nombre: 'Técnico en Producción Ganadera',
  instructor: 'Carlos Mendoza',
}

export const APRENDICES_DEMO: AprendizDemo[] = [
  {
    id: 'ap-1',
    nombres: 'Ana',
    apellidos: 'García',
    email: 'ana.garcia@sena.edu.co',
    documento: '1001234567',
    xpTotal: 320,
    nivel: 'profesional',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico', 'maestro_mejora'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3', 'zona4'],
    evidencias: [
      { zonaId: 'zona1', texto: 'La finca El Porvenir cuenta con 45 bovinos con condición corporal de 2.4/5, indicando subnutrición generalizada. Se identificaron deficiencias en infraestructura de ordeño y ausencia de plan sanitario preventivo. Se propone suplementación estratégica y mejora de praderas como acciones prioritarias para revertir los indicadores productivos.' },
      { zonaId: 'zona2', texto: 'Presupuesto anual proyecta ingresos por $48.500.000 y egresos por $41.200.000, con margen bruto del 15%. Se priorizaron: programa sanitario completo, suplementación mineral y mejora de cercas perimetrales. El plan es viable con recursos propios y ejecutable en el primer semestre sin necesidad de crédito externo.' },
      { zonaId: 'zona3', texto: 'Tablero muestra producción de leche en rojo (4.2 L/vaca/día vs meta 6.5), mortalidad crítica (8% vs meta 3%) e IEP fuera de rango (420 días vs meta 365). Tendencia general: deteriorando. Se requiere intervención inmediata en nutrición y protocolo reproductivo para revertir los indicadores críticos del hato.' },
      { zonaId: 'zona4', texto: 'Problema priorizado: baja producción de leche por déficit nutricional. Acciones: suplementación energética con bloques multinutricionales, rotación de potreros cada 21 días y análisis de suelos. Meta: alcanzar 5.5 L/vaca/día al tercer mes. Seguimiento mensual con registro en planillas de producción individual.' },
    ],
  },
  {
    id: 'ap-2',
    nombres: 'Luis',
    apellidos: 'Torres',
    email: 'luis.torres@sena.edu.co',
    documento: '1007654321',
    xpTotal: 310,
    nivel: 'profesional',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico', 'maestro_mejora'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3', 'zona4'],
    evidencias: [
      { zonaId: 'zona1', texto: 'Diagnóstico completo de El Porvenir: 45 animales con condición corporal deficiente, ausencia de registros productivos y praderas degradadas. Infraestructura de ordeño en estado regular requiere adecuaciones para cumplir normas de bienestar animal. Mortalidad del 8% duplica el límite técnico recomendado del 3%.' },
      { zonaId: 'zona2', texto: 'Plan de acción con presupuesto de $43.800.000. Tres prioridades: calendario sanitario completo ($8.200.000), mejora del sistema de ordeño ($12.500.000) y programa nutricional de suplementación ($6.800.000). Proyección de recuperar inversión en 18 meses mediante incremento en producción láctea y reducción de mortalidad.' },
      { zonaId: 'zona3', texto: 'IEP de 420 días es el indicador más crítico. Mortalidad elevada y baja condición corporal son consecuencia directa del déficit nutricional sistémico. Tendencia deteriorando en todos los indicadores reproductivos. Recomendación: protocolo de sincronización con nutrición estratégica de transición para vacas preparto.' },
      { zonaId: 'zona4', texto: 'Causa raíz: manejo reproductivo deficiente que genera IEP de 420 días. Plan correctivo: protocolo IATF en vacas con más de 60 días postparto. Responsable: médico veterinario. Plazo: 3 meses. Indicador de seguimiento: reducción de IEP a 390 días en el primer ciclo completo de evaluación.' },
    ],
  },
  {
    id: 'ap-3',
    nombres: 'Sofía',
    apellidos: 'Martínez',
    email: 'sofia.martinez@sena.edu.co',
    documento: '1009876543',
    xpTotal: 280,
    nivel: 'tecnico',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3'],
    evidencias: [
      { zonaId: 'zona1', texto: 'Sistema doble propósito con bajo rendimiento. Inventario de 45 animales con predominio de vacas paridas y baja producción láctea. Debilidades: ausencia de registros, praderas sin fertilizar y mortalidad en terneros del 8%, superando el límite aceptable. Se propone plan de choque en sanidad y nutrición como acciones inmediatas.' },
      { zonaId: 'zona2', texto: 'Presupuesto equilibrado: ingresos $48.500.000 y egresos $40.100.000. Prioridades: programa sanitario preventivo (urgente), mejora nutricional de praderas (importante) y sistematización de registros (estratégico). Cronograma de ejecución semestral con hitos medibles mensualmente para seguimiento del instructor.' },
      { zonaId: 'zona3', texto: '4 de 6 indicadores en estado crítico. Producción de leche (4.2 L/día) e IEP (420 días) más alejados de la meta. Condición corporal 2.4 confirma déficit nutricional sistémico. Tendencia: deteriorando. Se requiere plan de choque en nutrición antes de abordar los indicadores reproductivos secundarios.' },
    ],
  },
  {
    id: 'ap-4',
    nombres: 'Carlos',
    apellidos: 'Ruiz',
    email: 'carlos.ruiz@sena.edu.co',
    documento: '1003456789',
    xpTotal: 245,
    nivel: 'tecnico',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3'],
    evidencias: [
      { zonaId: 'zona1', texto: 'El Porvenir presenta deficiencias críticas en manejo sanitario y nutricional. Con 45 bovinos y producción de 4.2 litros por vaca al día, la finca está por debajo de estándares técnicos del sistema doble propósito. Infraestructura de corrales y sala de ordeño requiere inversión para garantizar inocuidad de la leche producida.' },
      { zonaId: 'zona2', texto: 'Planeación con margen bruto proyectado del 14.8%. Acciones priorizadas: vacunación completa del hato, ajuste de carga animal a capacidad de las praderas e implementación de sistema básico de registros. El plan es ejecutable con recursos propios sin necesidad de crédito externo en el primer semestre.' },
      { zonaId: 'zona3', texto: 'Mortalidad del 8% representa el doble del límite técnico recomendado. Ganancia diaria de peso de 0.35 kg/día en novillos está por debajo de la meta de 0.6 kg/día. Condición corporal 2.4 indica subalimentación generalizada. Se recomienda plan nutricional de emergencia en los próximos 30 días como intervención prioritaria.' },
    ],
  },
  {
    id: 'ap-5',
    nombres: 'María',
    apellidos: 'López',
    email: 'maria.lopez@sena.edu.co',
    documento: '1005432109',
    xpTotal: 160,
    nivel: 'tecnico',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente'],
    zonasCompletadas: ['zona1', 'zona2'],
    evidencias: [
      { zonaId: 'zona1', texto: 'Finca con potencial productivo limitado por malas prácticas de manejo. 45 animales con condición corporal promedio de 2.4. Las instalaciones de ordeño están en estado regular. La ausencia de registros impide evaluar la evolución productiva histórica, lo que dificulta tomar decisiones basadas en datos concretos.' },
      { zonaId: 'zona2', texto: 'Plan enfocado en las tres urgencias identificadas: sanidad, nutrición y registros. Presupuesto anual de $43.500.000 con ingresos proyectados de $48.500.000. La priorización se basó en el impacto esperado sobre los indicadores críticos identificados en la fase de diagnóstico de El Porvenir.' },
    ],
  },
  {
    id: 'ap-6',
    nombres: 'Juan',
    apellidos: 'Pérez',
    email: 'juan.perez@sena.edu.co',
    documento: '1008765432',
    xpTotal: 85,
    nivel: 'aprendiz',
    insignias: ['diagnosticador_agudo'],
    zonasCompletadas: ['zona1'],
    evidencias: [
      { zonaId: 'zona1', texto: 'En la finca El Porvenir encontramos varios problemas en el manejo del ganado. Los animales tienen baja condición corporal y la producción de leche es muy baja con 4.2 litros por vaca al día. La mortalidad es alta con un 8% que está por encima de lo recomendado. Se necesita mejorar la alimentación y el manejo sanitario.' },
    ],
  },
]
