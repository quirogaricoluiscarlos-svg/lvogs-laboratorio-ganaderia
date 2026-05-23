export interface FichaAdmin {
  id: string
  codigo: string
  nombre: string
  instructorId: string
  aprendices: number
  fechaInicio: string
  fechaFin: string
  activa: boolean
}

export interface UsuarioAdmin {
  id: string
  nombres: string
  apellidos: string
  email: string
  documento: string
  rol: 'aprendiz' | 'instructor' | 'admin'
  fichaId: string
  activo: boolean
}

export interface ConfigPlataforma {
  zona1: boolean
  zona2: boolean
  zona3: boolean
  zona4: boolean
  modoMantenimiento: boolean
  mensajeGlobal: string
}

export interface MetricasAdmin {
  sesionesActivas: number
  xpPromedio: number
  totalAprendices: number
  fichasActivas: number
  totalInstructores: number
  aprendicesPorZona: { zona: string; cantidad: number; porcentaje: number }[]
  tiempoPorZona: { zona: string; minutos: number }[]
  top3: { nombre: string; xp: number; nivel: string; zonas: number }[]
}

export const FICHAS_DEMO: FichaAdmin[] = [
  {
    id: 'f-1',
    codigo: 'DEMO-2025',
    nombre: 'Técnico en Producción Ganadera',
    instructorId: 'u-7',
    aprendices: 6,
    fechaInicio: '2025-01-15',
    fechaFin: '2025-12-15',
    activa: true,
  },
  {
    id: 'f-2',
    codigo: 'AGRO-2024',
    nombre: 'Técnico en Producción Ganadera',
    instructorId: 'u-8',
    aprendices: 12,
    fechaInicio: '2024-02-01',
    fechaFin: '2024-12-01',
    activa: false,
  },
]

export const USUARIOS_DEMO: UsuarioAdmin[] = [
  { id: 'u-1', nombres: 'Ana',    apellidos: 'García',   email: 'ana.garcia@sena.edu.co',     documento: '1001234567', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-2', nombres: 'Luis',   apellidos: 'Torres',   email: 'luis.torres@sena.edu.co',    documento: '1007654321', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-3', nombres: 'Sofía',  apellidos: 'Martínez', email: 'sofia.martinez@sena.edu.co', documento: '1009876543', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-4', nombres: 'Carlos', apellidos: 'Ruiz',     email: 'carlos.ruiz@sena.edu.co',    documento: '1003456789', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-5', nombres: 'María',  apellidos: 'López',    email: 'maria.lopez@sena.edu.co',    documento: '1005432109', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-6', nombres: 'Juan',   apellidos: 'Pérez',    email: 'juan.perez@sena.edu.co',     documento: '1008765432', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-7', nombres: 'Carlos', apellidos: 'Mendoza',  email: 'carlos.mendoza@sena.edu.co', documento: '7001234567', rol: 'instructor', fichaId: 'f-1', activo: true },
  { id: 'u-8', nombres: 'Pedro',  apellidos: 'Ramos',    email: 'pedro.ramos@sena.edu.co',    documento: '7009876543', rol: 'instructor', fichaId: 'f-2', activo: true },
  { id: 'u-9', nombres: 'Laura',  apellidos: 'Torres',   email: 'admin@demo.co',              documento: '9001234567', rol: 'admin',      fichaId: '',    activo: true },
]

export const METRICAS_DEMO: MetricasAdmin = {
  sesionesActivas: 14,
  xpPromedio: 233,
  totalAprendices: 18,
  fichasActivas: 1,
  totalInstructores: 2,
  aprendicesPorZona: [
    { zona: 'Z1 Diagnóstico',  cantidad: 18, porcentaje: 100 },
    { zona: 'Z2 Planeación',   cantidad: 14, porcentaje: 78  },
    { zona: 'Z3 Analítica',    cantidad: 10, porcentaje: 56  },
    { zona: 'Z4 Mejoramiento', cantidad: 6,  porcentaje: 33  },
  ],
  tiempoPorZona: [
    { zona: 'Z1', minutos: 18 },
    { zona: 'Z2', minutos: 22 },
    { zona: 'Z3', minutos: 25 },
    { zona: 'Z4', minutos: 28 },
  ],
  top3: [
    { nombre: 'Ana García',     xp: 320, nivel: 'profesional', zonas: 4 },
    { nombre: 'Luis Torres',    xp: 310, nivel: 'profesional', zonas: 4 },
    { nombre: 'Sofía Martínez', xp: 280, nivel: 'técnico',     zonas: 3 },
  ],
}

export const CONFIG_INICIAL: ConfigPlataforma = {
  zona1: true,
  zona2: true,
  zona3: true,
  zona4: true,
  modoMantenimiento: false,
  mensajeGlobal: '',
}