import { useMemo, useState } from 'react'
import Badge from '../components/common/Badge.jsx'
import Button from '../components/common/Button.jsx'
import SyncStatus from '../components/common/SyncStatus.jsx'
import { API_BASE_URL } from '../services/api.config.js'
import { getPendingSyncItems, getSyncState } from '../services/sync.service.js'
import AdminFilters from '../components/dashboards/AdminFilters.jsx'
import AdminGlobalReport from '../components/dashboards/AdminGlobalReport.jsx'
import AdminSummaryCards from '../components/dashboards/AdminSummaryCards.jsx'
import FichaManagementTable from '../components/dashboards/FichaManagementTable.jsx'
import InstructorAssignmentPanel from '../components/dashboards/InstructorAssignmentPanel.jsx'
import SystemActivityLogs from '../components/dashboards/SystemActivityLogs.jsx'
import UserManagementTable from '../components/dashboards/UserManagementTable.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import baseFichas from '../data/fichas.demo.json'
import logs from '../data/logs.demo.json'
import baseUsers from '../data/users.demo.json'
import { getCurrentUser, getDemoUserByRole } from '../services/auth.demo.service.js'
import { exportAdminGlobalExcel } from '../services/exportExcel.service.js'
import { readStorage, writeStorage } from '../services/storage.service.js'

const ADMIN_USERS_KEY = 'lvogs.admin.users'
const ADMIN_FICHAS_KEY = 'lvogs.admin.fichas'

function getProgress(user) {
  return user.demoProgress ?? { zones: {}, xp: user.initialXp ?? 0, evidences: {} }
}

function getAverageProgress(user) {
  const zones = Object.values(getProgress(user).zones ?? {})
  if (!zones.length) return 0
  return Math.round(zones.reduce((sum, zone) => sum + (zone.progress ?? 0), 0) / zones.length)
}

function getRisk(user) {
  if (user.role !== 'aprendiz') return { tone: 'verde', label: 'No aplica' }
  if (user.riskOverride === 'rojo') return { tone: 'rojo', label: 'Rojo' }
  const progress = getAverageProgress(user)
  const lastAccess = user.lastAccess ? new Date(user.lastAccess).getTime() : 0
  const inactiveDays = lastAccess ? Math.floor((new Date('2026-05-20').getTime() - lastAccess) / 86400000) : 99
  if (inactiveDays >= 8 || progress < 15) return { tone: 'rojo', label: 'Rojo' }
  if (inactiveDays >= 4 || progress < 45) return { tone: 'amarillo', label: 'Amarillo' }
  return { tone: 'verde', label: 'Verde' }
}

function mergeUsers(userOverrides) {
  return baseUsers.map((user) => ({
    ...user,
    status: 'activo',
    ...userOverrides[user.id],
  }))
}

function mergeFichas(fichaOverrides) {
  const overrideItems = Object.values(fichaOverrides).filter((ficha) => ficha.isCreatedDemo)
  return [
    ...baseFichas.map((ficha) => ({
      ...ficha,
      status: 'activa',
      ...fichaOverrides[ficha.id],
    })),
    ...overrideItems,
  ]
}

function enrichFichas(fichas, users) {
  return fichas.map((ficha) => {
    const learners = users.filter((user) => user.role === 'aprendiz' && user.fichaId === ficha.id)
    const instructor = users.find((user) => user.id === ficha.instructorId)
    const averageProgress = learners.length
      ? Math.round(learners.reduce((sum, user) => sum + getAverageProgress(user), 0) / learners.length)
      : ficha.averageProgress ?? 0

    return {
      ...ficha,
      instructorName: instructor?.name ?? 'Sin instructor',
      apprenticesCount: learners.length,
      averageProgress,
    }
  })
}

function enrichUsers(users, fichas) {
  return users.map((user) => {
    const ficha = fichas.find((item) => item.id === user.fichaId)
    const risk = getRisk(user)
    return {
      ...user,
      fichaCode: ficha?.code,
      progress: getAverageProgress(user),
      xp: getProgress(user).xp ?? user.initialXp ?? 0,
      evidenceCount: Object.keys(getProgress(user).evidences ?? {}).length,
      riskLabel: risk.label,
      riskTone: risk.tone,
    }
  })
}

function buildSummary(users, fichas) {
  const apprentices = users.filter((user) => user.role === 'aprendiz')
  const activeApprentices = apprentices.filter((user) => user.status === 'activo').length
  const activeInstructors = users.filter((user) => user.role === 'instructor' && user.status === 'activo').length
  const admins = users.filter((user) => user.role === 'administrador').length
  const activeFichas = fichas.filter((ficha) => ficha.status === 'activa').length
  const globalProgress = apprentices.length
    ? Math.round(apprentices.reduce((sum, user) => sum + user.progress, 0) / apprentices.length)
    : 0
  const riskUsers = apprentices.filter((user) => user.riskTone !== 'verde').length

  return {
    activeApprentices,
    activeInstructors,
    admins,
    totalFichas: fichas.length,
    activeFichas,
    inactiveFichas: fichas.length - activeFichas,
    globalProgress,
    riskUsers,
  }
}

function buildGlobalReport(users, fichas) {
  const apprentices = users.filter((user) => user.role === 'aprendiz')
  return {
    roleDistribution: {
      aprendiz: apprentices.length,
      instructor: users.filter((user) => user.role === 'instructor').length,
      administrador: users.filter((user) => user.role === 'administrador').length,
    },
    learnersByFicha: fichas.map((ficha) => ({
      code: ficha.code,
      count: apprentices.filter((user) => user.fichaId === ficha.id).length,
    })),
    fichaProgress: fichas.map((ficha) => ({
      code: ficha.code,
      averageProgress: ficha.averageProgress,
      riskCount: apprentices.filter((user) => user.fichaId === ficha.id && user.riskTone !== 'verde').length,
    })),
    evidenceCount: apprentices.reduce((sum, user) => sum + user.evidenceCount, 0),
  }
}

function buildInstructors(users, fichas) {
  return users
    .filter((user) => user.role === 'instructor')
    .map((instructor) => ({
      ...instructor,
      assignedFichaCodes: fichas.filter((ficha) => ficha.instructorId === instructor.id).map((ficha) => ficha.code),
    }))
}

function filterUsers(users, filters) {
  return users.filter((user) => {
    const byRole = filters.role === 'all' || user.role === filters.role
    const byStatus = filters.status === 'all' || user.status === filters.status
    const byFicha = filters.fichaId === 'all' || user.fichaId === filters.fichaId
    return byRole && byStatus && byFicha
  })
}

export default function AdminDashboard() {
  const admin = getCurrentUser()?.role === 'administrador' ? getCurrentUser() : getDemoUserByRole('administrador')
  const [userOverrides, setUserOverrides] = useState(() => readStorage(ADMIN_USERS_KEY, {}))
  const [fichaOverrides, setFichaOverrides] = useState(() => readStorage(ADMIN_FICHAS_KEY, {}))
  const [filters, setFilters] = useState({ role: 'all', status: 'all', fichaId: 'all' })
  const [selectedUser, setSelectedUser] = useState(null)

  const users = useMemo(() => mergeUsers(userOverrides), [userOverrides])
  const fichas = useMemo(() => enrichFichas(mergeFichas(fichaOverrides), users), [fichaOverrides, users])
  const enrichedUsers = useMemo(() => enrichUsers(users, fichas), [users, fichas])
  const filteredUsers = useMemo(() => filterUsers(enrichedUsers, filters), [enrichedUsers, filters])
  const instructors = useMemo(() => buildInstructors(enrichedUsers, fichas), [enrichedUsers, fichas])
  const apprentices = enrichedUsers.filter((user) => user.role === 'aprendiz')
  const summary = buildSummary(enrichedUsers, fichas)
  const globalReport = buildGlobalReport(enrichedUsers, fichas)
  const riskRows = apprentices.map((user) => ({
    Aprendiz: user.name,
    Ficha: user.fichaCode,
    Riesgo: user.riskLabel,
    Progreso: `${user.progress}%`,
    UltimoAcceso: user.lastAccess ?? '',
  }))
  const syncState = getSyncState()
  const pendingSyncItems = getPendingSyncItems()

  function persistUserOverrides(nextOverrides) {
    setUserOverrides(nextOverrides)
    writeStorage(ADMIN_USERS_KEY, nextOverrides)
  }

  function persistFichaOverrides(nextOverrides) {
    setFichaOverrides(nextOverrides)
    writeStorage(ADMIN_FICHAS_KEY, nextOverrides)
  }

  function handleToggleUserStatus(userId) {
    const currentStatus = userOverrides[userId]?.status ?? 'activo'
    persistUserOverrides({
      ...userOverrides,
      [userId]: {
        ...(userOverrides[userId] ?? {}),
        status: currentStatus === 'activo' ? 'inactivo' : 'activo',
      },
    })
  }

  function handleChangeRole(userId, role) {
    persistUserOverrides({
      ...userOverrides,
      [userId]: {
        ...(userOverrides[userId] ?? {}),
        role,
      },
    })
  }

  function handleUpdateFicha(fichaId, changes) {
    persistFichaOverrides({
      ...fichaOverrides,
      [fichaId]: {
        ...(fichaOverrides[fichaId] ?? {}),
        ...changes,
      },
    })
  }

  function handleCreateFicha() {
    const id = `fic-demo-${Date.now()}`
    persistFichaOverrides({
      ...fichaOverrides,
      [id]: {
        id,
        code: `DEMO-${Object.keys(fichaOverrides).length + 1}`,
        name: 'Ficha demo',
        program: 'Programa demo ganadero',
        center: 'Centro Agropecuario SENA',
        instructorId: instructors[0]?.id ?? 'usr-ins-001',
        status: 'activa',
        averageProgress: 0,
        apprentices: 0,
        isCreatedDemo: true,
      },
    })
  }

  function handleAssignInstructor(instructorId, fichaId) {
    handleUpdateFicha(fichaId, { instructorId, status: fichaOverrides[fichaId]?.status ?? 'activa' })
  }

  return (
    <AppLayout>
      <section className="page-title">
        <Badge tone="warning">Administrador</Badge>
        <h1>Gestion institucional LVOGS</h1>
        <p>
          {admin.name} puede revisar usuarios, fichas, asignaciones, logs y metricas globales del entorno
          academico sin calificar evidencias ni recorrer la ruta inmersiva.
        </p>
      </section>

      <section className="alert-panel">
        <strong>Tratamiento de datos</strong>
        <span>
          Este panel corresponde a una version academica de prueba. La gestion de datos se realiza con fines
          formativos, evaluativos y de seguimiento pedagogico. La validacion juridica e institucional queda
          prevista para una fase posterior.
        </span>
      </section>
      <SyncStatus />

      <section className="admin-section">
        <div className="report-meta-grid">
          <span>
            <strong>Estado backend</strong>
            {syncState.status}
          </span>
          <span>
            <strong>URL API</strong>
            {API_BASE_URL}
          </span>
          <span>
            <strong>Ultima sincronizacion</strong>
            {syncState.lastSyncAt ?? 'Sin registro'}
          </span>
          <span>
            <strong>Modo actual</strong>
            {syncState.mode}
          </span>
          <span>
            <strong>Registros locales pendientes</strong>
            {pendingSyncItems.length}
          </span>
        </div>
      </section>

      <div className="instructor-toolbar">
        <div>
          <strong>Reporte global</strong>
          <span>Usuarios, fichas, instructores, aprendices, logs y riesgo academico.</span>
        </div>
        <Button
          onClick={() =>
            exportAdminGlobalExcel({
              summary,
              users: enrichedUsers,
              fichas,
              instructors,
              apprentices,
              logs,
              riskRows,
            })
          }
        >
          Exportar reporte global
        </Button>
      </div>

      <AdminSummaryCards summary={summary} />
      <AdminGlobalReport report={globalReport} />

      <section className="admin-section">
        <div className="report-section__header">
          <div>
            <h2>Gestion de usuarios</h2>
            <p>Activacion, cambio de rol demo y filtros por rol, estado y ficha.</p>
          </div>
          {selectedUser && (
            <Badge tone="info">
              Detalle: {selectedUser.name} - {selectedUser.role}
            </Badge>
          )}
        </div>
        <AdminFilters filters={filters} fichas={fichas} onChange={setFilters} />
        <UserManagementTable
          users={filteredUsers}
          fichas={fichas}
          onToggleStatus={handleToggleUserStatus}
          onChangeRole={handleChangeRole}
          onSelectUser={setSelectedUser}
        />
      </section>

      <FichaManagementTable
        fichas={fichas}
        instructors={instructors}
        onUpdateFicha={handleUpdateFicha}
        onCreateFicha={handleCreateFicha}
      />

      <InstructorAssignmentPanel instructors={instructors} fichas={fichas} onAssign={handleAssignInstructor} />
      <SystemActivityLogs logs={logs} />
    </AppLayout>
  )
}
