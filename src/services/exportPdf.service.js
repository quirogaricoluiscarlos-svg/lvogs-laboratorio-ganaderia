import { jsPDF } from 'jspdf'

function addWrappedText(doc, text, x, y, maxWidth, lineHeight = 7) {
  const lines = doc.splitTextToSize(String(text || 'Sin datos'), maxWidth)
  doc.text(lines, x, y)
  return y + lines.length * lineHeight
}

function ensurePage(doc, y) {
  if (y > 270) {
    doc.addPage()
    return 20
  }
  return y
}

export function createPlanPdf(report) {
  const doc = new jsPDF()
  let y = 20

  doc.setFont('helvetica', 'bold')
  doc.setTextColor(0, 48, 77)
  doc.setFontSize(18)
  doc.text('LVOGS / SENA', 20, y)
  y += 10
  doc.setFontSize(15)
  y = addWrappedText(doc, report.title, 20, y, 170, 8)
  y += 6

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  y = addWrappedText(doc, `Fecha de generacion: ${new Date(report.generatedAt).toLocaleString('es-CO')}`, 20, y, 170)
  y = addWrappedText(doc, `Aprendiz: ${report.user.name}`, 20, y, 170)
  y = addWrappedText(doc, `Ficha: ${report.ficha?.code ?? report.user.fichaId ?? 'Sin ficha'}`, 20, y, 170)
  y = addWrappedText(doc, `Progreso: ${report.completeness}% | XP: ${report.progress.xp} | Nivel: ${report.progress.level}`, 20, y, 170)
  y += 5

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('Introduccion', 20, y)
  y += 8
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  y = addWrappedText(doc, 'Este documento consolida las evidencias registradas en las cuatro zonas RAP del laboratorio virtual.', 20, y, 170)

  report.sections.forEach((section, index) => {
    y = ensurePage(doc, y + 6)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text(`Seccion ${index + 1}: ${section.title}`, 20, y)
    y += 7
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    y = addWrappedText(doc, `Estado: ${section.complete ? 'completa' : 'incompleta'}`, 20, y, 170)
    section.fields.slice(0, 6).forEach((field) => {
      y = ensurePage(doc, y)
      doc.setFont('helvetica', 'bold')
      y = addWrappedText(doc, field.label, 20, y, 170)
      doc.setFont('helvetica', 'normal')
      y = addWrappedText(doc, field.value, 24, y, 160)
    })
  })

  y = ensurePage(doc, y + 6)
  doc.setFont('helvetica', 'bold')
  doc.text('Resumen de gamificacion', 20, y)
  y += 7
  doc.setFont('helvetica', 'normal')
  y = addWrappedText(doc, report.badges.map((badge) => badge.name).join(', ') || 'Sin insignias registradas', 20, y, 170)

  y = ensurePage(doc, y + 6)
  doc.setFont('helvetica', 'bold')
  doc.text('Conclusiones', 20, y)
  y += 7
  doc.setFont('helvetica', 'normal')
  report.conclusions.forEach((conclusion) => {
    y = ensurePage(doc, y)
    y = addWrappedText(doc, `- ${conclusion}`, 20, y, 170)
  })

  y = ensurePage(doc, y + 6)
  doc.setFont('helvetica', 'bold')
  doc.text('Nota de referente tecnico', 20, y)
  y += 7
  doc.setFont('helvetica', 'normal')
  addWrappedText(doc, report.technicalNote, 20, y, 170)

  return doc
}

export function exportPlanPdf(report) {
  const doc = createPlanPdf(report)
  doc.save('plan-integral-lvogs.pdf')
}
