const users = [
  {
    id: 'usr-apr-001',
    name: 'Laura Aprendiz',
    document: '1002456789',
    email: 'aprendiz.demo@lvogs.local',
    role: 'aprendiz',
    fichaId: 'fic-001',
    status: 'activo',
  },
  {
    id: 'usr-ins-001',
    name: 'Carlos Instructor',
    document: '79456123',
    email: 'instructor.demo@lvogs.local',
    role: 'instructor',
    status: 'activo',
  },
  {
    id: 'usr-adm-001',
    name: 'Admin LVOGS',
    document: '900001',
    email: 'admin.demo@lvogs.local',
    role: 'administrador',
    status: 'activo',
  },
]

const fichas = [
  {
    id: 'fic-001',
    code: '2874010',
    name: 'Ficha 2874010',
    program: 'Produccion ganadera sostenible',
    center: 'Centro Agropecuario SENA',
    instructorId: 'usr-ins-001',
    status: 'activa',
  },
]

const progress = [
  {
    id: 'prg-001',
    userId: 'usr-apr-001',
    zones: {
      1: { status: 'completada', progress: 100 },
      2: { status: 'completada', progress: 100 },
      3: { status: 'en progreso', progress: 45 },
      4: { status: 'bloqueada', progress: 0 },
    },
    xp: 520,
    level: 3,
    lastActivity: 'Indicadores calculados',
  },
]

const evidences = [
  {
    id: 'ev-001',
    userId: 'usr-apr-001',
    zoneId: 1,
    rap: 'RAP 1',
    summary: 'Diagnostico y linea base registrados.',
    status: 'entregada',
    savedAt: '2026-05-20T10:00:00.000Z',
  },
  {
    id: 'ev-002',
    userId: 'usr-apr-001',
    zoneId: 2,
    rap: 'RAP 2',
    summary: 'Planeacion y programacion consolidadas.',
    status: 'entregada',
    savedAt: '2026-05-20T11:00:00.000Z',
  },
]

const decisions = [
  {
    id: 'dec-001',
    userId: 'usr-apr-001',
    zoneId: 2,
    scenario: 'Alza del concentrado',
    decision: 'Ajustar presupuesto y priorizar compras criticas.',
    consequence: 'Se mantiene continuidad operativa sin exceder el presupuesto base.',
    createdAt: '2026-05-20T11:30:00.000Z',
  },
]

const badges = [
  {
    id: 'diagnosticador-agudo',
    name: 'Diagnosticador Agudo',
    description: 'Completa la evidencia de diagnostico y linea base.',
    rule: 'Completar RAP 1',
  },
  {
    id: 'planificador-eficiente',
    name: 'Planificador Eficiente',
    description: 'Completa la evidencia de planeacion y programacion.',
    rule: 'Completar RAP 2',
  },
  {
    id: 'ojo-analitico',
    name: 'Ojo Analitico',
    description: 'Interpreta indicadores ganaderos de manera consistente.',
    rule: 'Completar RAP 3',
  },
]

const reports = [
  {
    id: 'rep-001',
    userId: 'usr-apr-001',
    title: 'Plan Integral de Operaciones Ganaderas Sostenibles',
    status: 'incompleto',
    generatedAt: '2026-05-20T12:00:00.000Z',
  },
]

const logs = [
  {
    id: 'log-001',
    date: '2026-05-20 08:10',
    user: 'Laura Aprendiz',
    role: 'aprendiz',
    action: 'Inicio de sesion',
    module: 'Login',
    detail: 'Acceso demo correcto.',
  },
  {
    id: 'log-002',
    date: '2026-05-20 09:20',
    user: 'Admin LVOGS',
    role: 'administrador',
    action: 'Exportacion de reporte',
    module: 'Panel Administrador',
    detail: 'Reporte global demo generado.',
  },
]

module.exports = {
  users,
  fichas,
  progress,
  evidences,
  decisions,
  badges,
  reports,
  logs,
}
