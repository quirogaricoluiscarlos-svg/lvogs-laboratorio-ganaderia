import * as XLSX from 'xlsx'

function evidenceRows(report) {
  return report.sections.flatMap((section) =>
    section.fields.length
      ? section.fields.map((field) => ({
          Seccion: section.title,
          Campo: field.label,
          Valor: field.value,
        }))
      : [{ Seccion: section.title, Campo: 'Estado', Valor: 'Sin evidencia registrada' }],
  )
}

export function createPlanWorkbook(report) {
  const workbook = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet([
      {
        Titulo: report.title,
        Aprendiz: report.user.name,
        Ficha: report.ficha?.code ?? report.user.fichaId ?? '',
        Progreso: `${report.completeness}%`,
        XP: report.progress.xp,
        Nivel: report.progress.level,
        Estado: report.isComplete ? 'Listo para exportar' : 'Incompleto',
        Generado: report.generatedAt,
      },
    ]),
    'Resumen',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      Object.entries(report.progress.zones ?? {}).map(([zoneId, zone]) => ({
        Zona: zoneId,
        Estado: zone.status,
        Progreso: zone.progress,
        Completado: zone.completedAt ?? '',
      })),
    ),
    'Progreso',
  )

  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(evidenceRows(report)), 'Evidencias')

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(report.badges.map((badge) => ({ Insignia: badge.name, Descripcion: badge.description }))),
    'Insignias',
  )

  if (report.decisions.length) {
    XLSX.utils.book_append_sheet(
      workbook,
      XLSX.utils.json_to_sheet(
        report.decisions.map((item) => ({ Fuente: item.source, Datos: JSON.stringify(item.data) })),
      ),
      'Decisiones',
    )
  }

  return workbook
}

export function exportPlanExcel(report) {
  const workbook = createPlanWorkbook(report)
  XLSX.writeFile(workbook, 'plan-integral-lvogs.xlsx')
}

export function createInstructorFichaWorkbook({ ficha, summary, learners, evidences }) {
  const workbook = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet([
      {
        Ficha: ficha?.code ?? 'Todas',
        Programa: ficha?.program ?? 'Todas las fichas asignadas',
        Aprendices: summary.totalLearners,
        ProgresoPromedio: `${summary.averageProgress}%`,
        Riesgo: summary.riskLearners,
        Evidencias: summary.evidenceCount,
        XPPromedio: summary.averageXp,
      },
    ]),
    'Resumen',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      learners.map((learner) => ({
        Aprendiz: learner.name,
        Documento: learner.document,
        Ficha: learner.fichaCode,
        Progreso: `${learner.generalProgress}%`,
        ZonaActual: learner.currentZone,
        UltimoAcceso: learner.lastAccess,
        Evidencias: learner.evidenceCount,
        XP: learner.xp,
        Insignias: learner.badges.length,
        Riesgo: learner.risk.label,
      })),
    ),
    'Aprendices',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      evidences.map((evidence) => ({
        Aprendiz: evidence.learnerName,
        RAP: evidence.rap,
        Zona: evidence.zone,
        Resumen: evidence.summary,
        Fecha: evidence.date,
        Estado: evidence.status,
      })),
    ),
    'Evidencias',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      learners.map((learner) => ({
        Aprendiz: learner.name,
        Riesgo: learner.risk.label,
        Color: learner.risk.tone,
        Recomendacion: learner.recommendations.join(' '),
      })),
    ),
    'Riesgo',
  )

  return workbook
}

export function exportInstructorFichaExcel({ ficha, summary, learners, evidences }) {
  const workbook = createInstructorFichaWorkbook({ ficha, summary, learners, evidences })
  XLSX.writeFile(workbook, `seguimiento-ficha-${ficha?.code ?? 'todas'}.xlsx`)
}

export function createAdminGlobalWorkbook({ summary, users, fichas, instructors, apprentices, logs, riskRows }) {
  const workbook = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet([
      {
        AprendicesActivos: summary.activeApprentices,
        InstructoresActivos: summary.activeInstructors,
        Administradores: summary.admins,
        TotalFichas: summary.totalFichas,
        FichasActivas: summary.activeFichas,
        FichasInactivas: summary.inactiveFichas,
        ProgresoPromedioGlobal: `${summary.globalProgress}%`,
        UsuariosEnRiesgo: summary.riskUsers,
      },
    ]),
    'Resumen Global',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      users.map((user) => ({
        Nombre: user.name,
        Documento: user.document,
        Correo: user.email,
        Rol: user.role,
        Ficha: user.fichaCode ?? '',
        Estado: user.status,
        UltimoAcceso: user.lastAccess ?? '',
      })),
    ),
    'Usuarios',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      fichas.map((ficha) => ({
        Codigo: ficha.code,
        Programa: ficha.program,
        Centro: ficha.center,
        Instructor: ficha.instructorName ?? '',
        Aprendices: ficha.apprenticesCount,
        Estado: ficha.status,
        ProgresoPromedio: `${ficha.averageProgress}%`,
      })),
    ),
    'Fichas',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      instructors.map((instructor) => ({
        Instructor: instructor.name,
        Documento: instructor.document,
        Correo: instructor.email,
        Fichas: instructor.assignedFichaCodes.join(', '),
        Estado: instructor.status,
      })),
    ),
    'Instructores',
  )

  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(
      apprentices.map((apprentice) => ({
        Aprendiz: apprentice.name,
        Documento: apprentice.document,
        Ficha: apprentice.fichaCode,
        Progreso: `${apprentice.progress}%`,
        XP: apprentice.xp,
        Riesgo: apprentice.riskLabel,
      })),
    ),
    'Aprendices',
  )

  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(logs), 'Logs')
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(riskRows), 'Riesgo')

  return workbook
}

export function exportAdminGlobalExcel(report) {
  const workbook = createAdminGlobalWorkbook(report)
  XLSX.writeFile(workbook, 'reporte-global-lvogs.xlsx')
}
