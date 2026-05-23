// ============================================================
// TIPOS GLOBALES — LVOGS
// ============================================================

// --- USUARIOS Y ROLES ---
export type Rol = 'aprendiz' | 'instructor' | 'admin'

export interface Usuario {
  id: string
  nombres: string
  apellidos: string
  email: string
  documento: string
  codigoFicha: string
  rol: Rol
  avatar?: string
  creadoEn: string
}

// --- PROGRESO Y ZONAS ---
export type ZonaId = 'zona1' | 'zona2' | 'zona3' | 'zona4'
export type MomentoId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7'
export type EstadoMomento = 'bloqueado' | 'disponible' | 'en_progreso' | 'completado'

export interface ProgresoZona {
  zonaId: ZonaId
  estado: EstadoMomento
  momentoActual: MomentoId
  momentosCompletados: MomentoId[]
  xpGanado: number
  porcentaje: number
  completadoEn?: string
}

export interface ProgresoAprendiz {
  usuarioId: string
  zonas: Record<ZonaId, ProgresoZona>
  xpTotal: number
  nivel: NivelExperiencia
  insignias: InsigniaId[]
  bitacora: EntradaBitacora[]
  planIntegral: PlanIntegral
}

// --- GAMIFICACIÓN ---
export type NivelExperiencia =
  | 'aprendiz'       // 0–150 XP
  | 'tecnico'        // 151–300 XP
  | 'profesional'    // 301–450 XP
  | 'especialista'   // 451–550 XP
  | 'gestor_senior'  // 551–600 XP

export type InsigniaId =
  | 'diagnosticador_agudo'
  | 'planificador_eficiente'
  | 'ojo_analitico'
  | 'maestro_mejora'
  | 'guardian_hato'
  | 'financista_verde'
  | 'resiliente'
  | 'mentor'
  | 'ganadero_integral'
  | 'elite_sostenible'

export interface Insignia {
  id: InsigniaId
  nombre: string
  descripcion: string
  icono: string
  xpRequerido: number
  zona?: ZonaId
}

// --- BITÁCORA DE DECISIONES ---
export interface EntradaBitacora {
  id: string
  fecha: string
  zonaId: ZonaId
  momento: MomentoId
  escenario: string
  opcionElegida: string
  descripcionOpcion: string
  consecuencia: string
  xpGanado: number
}

// --- EVIDENCIAS ---
export type TipoEvidencia =
  | 'diagnostico'
  | 'planeacion'
  | 'analitica'
  | 'mejoramiento'
  | 'plan_integral'

export interface Evidencia {
  id: string
  usuarioId: string
  zonaId: ZonaId
  tipo: TipoEvidencia
  datos: Record<string, unknown>
  archivoUrl?: string
  creadaEn: string
  calificacion?: CalificacionRubrica
}

export type NivelRubrica = 'insuficiente' | 'basico' | 'competente' | 'avanzado'

export interface CalificacionRubrica {
  criterios: Record<string, NivelRubrica>
  comentarioInstructor?: string
  calificadaEn: string
  instructorId: string
}

// --- PLAN INTEGRAL ---
export interface PlanIntegral {
  diagnostico?: SeccionDiagnostico
  planeacion?: SeccionPlaneacion
  analitica?: SeccionAnalitica
  mejoramiento?: SeccionMejoramiento
  completado: boolean
  exportadoEn?: string
}

export interface SeccionDiagnostico {
  inventario: ItemInventario[]
  infraestructura: ItemInfraestructura[]
  recursosNaturales: string
  talentHumano: string
  debilidadesIdentificadas: string[]
  conclusiones: string
}

export interface SeccionPlaneacion {
  presupuesto: Presupuesto
  cronogramaSanitario: EventoSanitario[]
  ordenesTrabajon: OrdenTrabajo[]
  decisionesJustificadas: string
}

export interface SeccionAnalitica {
  indicadores: IndicadorGanadero[]
  periodoAnalisis: string
  variaciones: string
  tendencia: 'mejorando' | 'estable' | 'deteriorando'
  conclusiones: string
}

export interface SeccionMejoramiento {
  causaRaiz: string
  analisisEspinaHigado: Record<string, string[]>
  planMejora: AccionMejora[]
  cronogramaImplementacion: string
  indicadorSeguimiento: string
}

// --- DATOS TÉCNICOS GANADEROS ---
export type CategoriaAnimal =
  | 'vaca_parida'
  | 'vaca_horra'
  | 'novilla_vientre'
  | 'toro'
  | 'novillo_ceba'
  | 'ternero'
  | 'ternera'

export interface ItemInventario {
  id: string
  categoria: CategoriaAnimal
  cantidad: number
  identificacion?: string
  condicionCorporal?: 1 | 2 | 3 | 4 | 5
  observaciones?: string
}

export type EstadoInfraestructura = 'bueno' | 'regular' | 'malo'

export interface ItemInfraestructura {
  nombre: string
  estado: EstadoInfraestructura
  observacion?: string
  costoEstimadoReparacion?: number
}

export interface Presupuesto {
  ingresos: LineaPresupuesto[]
  egresos: LineaPresupuesto[]
  totalIngresos: number
  totalEgresos: number
  margenBruto: number
  porcentajeMargen: number
}

export interface LineaPresupuesto {
  concepto: string
  valor: number
  periodicidad: 'mensual' | 'trimestral' | 'anual' | 'unica'
}

export interface EventoSanitario {
  actividad: string
  mes: number
  dia?: number
  responsable?: string
  costo?: number
  periodoRetiro?: number
}

export interface OrdenTrabajo {
  id: string
  descripcion: string
  responsable: string
  fechaInicio: string
  fechaFin: string
  presupuesto: number
  estado: 'pendiente' | 'en_progreso' | 'completada'
}

export interface IndicadorGanadero {
  nombre: string
  valor: number
  unidad: string
  meta: number
  estado: 'ok' | 'alerta' | 'critico'
  tendencia?: 'subiendo' | 'estable' | 'bajando'
}

export interface AccionMejora {
  objetivo: string
  accion: string
  responsable: string
  plazo: string
  indicador: string
  presupuesto: number
  estado: 'pendiente' | 'en_progreso' | 'completada'
}

// --- FICHA Y GESTIÓN ACADÉMICA ---
export interface Ficha {
  codigo: string
  nombre: string
  programa: string
  instructorId: string
  aprendices: string[]
  fechaInicio: string
  fechaFin: string
  activa: boolean
}

// --- MEDIOS ---
export type TipoMedio = 'video' | 'animacion' | 'recorrido360'

export interface MedioConfig {
  archivo: string
  ruta: string
  tipo: TipoMedio
  zonaId: ZonaId
  momento: MomentoId
  duracion?: string
  descripcion: string
}
