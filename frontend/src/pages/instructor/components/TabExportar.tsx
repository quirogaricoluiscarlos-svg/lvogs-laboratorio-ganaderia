import { FICHA_DEMO } from '../data/aprendicesDemo'
import type { AprendizDemo } from '../data/aprendicesDemo'
import type { CalificacionZona } from '../hooks/usePanelInstructor'

interface Props {
  aprendices: AprendizDemo[]
  calificaciones: Record<string, CalificacionZona>
}

export default function TabExportar({ aprendices, calificaciones }: Props) {
  const promedioZonas  = aprendices.reduce((s, a) => s + a.zonasCompletadas.length, 0) / aprendices.length
  const promedioXP     = Math.round(aprendices.reduce((s, a) => s + a.xpTotal, 0) / aprendices.length)
  const phvaCompletos  = aprendices.filter(a => a.zonasCompletadas.length === 4).length

  function exportarCSV() {
    const headers = ['Nombre', 'Email', 'Documento', 'Zonas Completadas', 'XP Total', 'Nivel', 'Insignias', 'Zonas Calificadas']
    const rows = aprendices.map(a => {
      const calificadas = a.zonasCompletadas.filter(z => calificaciones[`${a.id}-${z}`]?.guardada).length
      return [
        `${a.nombres} ${a.apellidos}`,
        a.email,
        a.documento,
        a.zonasCompletadas.length,
        a.xpTotal,
        a.nivel,
        a.insignias.length,
        calificadas,
      ].join(',')
    })
    const csv  = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url  = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href     = url
    link.download = `reporte-lvogs-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="card p-6 space-y-4">
        <h3 className="font-semibold text-gray-800">📄 Exportar reporte del grupo</h3>
        <p className="text-sm text-lvogs-gris">
          Ficha <strong>{FICHA_DEMO.codigo}</strong> — {FICHA_DEMO.nombre} — {aprendices.length} aprendices
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-gray-200 rounded-xl p-4 space-y-2">
            <p className="font-medium text-gray-800 text-sm">📊 CSV</p>
            <p className="text-xs text-lvogs-gris">
              Tabla con nombre, zonas, XP, nivel, insignias y calificaciones. Compatible con Excel.
            </p>
            <button onClick={exportarCSV} className="btn-primary w-full text-sm py-2">
              Descargar CSV →
            </button>
          </div>

          <div className="border-2 border-gray-200 rounded-xl p-4 space-y-2">
            <p className="font-medium text-gray-800 text-sm">🖨️ PDF</p>
            <p className="text-xs text-lvogs-gris">
              Reporte formateado con tabla del grupo y resumen estadístico. Listo para imprimir.
            </p>
            <button onClick={() => window.print()} className="btn-secondary w-full text-sm py-2">
              Imprimir / Guardar PDF →
            </button>
          </div>
        </div>
      </div>

      {/* Área de impresión — invisible en pantalla, visible en @media print */}
      <div
        id="lvogs-print-area"
        style={{ overflow: 'hidden', height: 0 }}
      >
        <style>{`
          @media print {
            body * { visibility: hidden; }
            #lvogs-print-area { visibility: visible; height: auto !important; overflow: visible !important; position: absolute; top: 0; left: 0; width: 100%; }
            #lvogs-print-area * { visibility: visible; }
          }
        `}</style>

        <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '2px solid #006400', paddingBottom: '1rem' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.25rem', color: '#006400' }}>
                LVOGS — Laboratorio Virtual Ganadero
              </h1>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: '#555' }}>
                Ficha {FICHA_DEMO.codigo} — {FICHA_DEMO.nombre}
              </p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#555' }}>
              <p style={{ margin: 0 }}>Instructor: {FICHA_DEMO.instructor}</p>
              <p style={{ margin: 0 }}>Generado: {new Date().toLocaleDateString('es-CO')}</p>
            </div>
          </div>

          <h2 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Progreso del grupo</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', marginBottom: '2rem' }}>
            <thead>
              <tr style={{ background: '#f3f4f6' }}>
                {['Aprendiz', 'Email', 'Zonas', 'XP', 'Nivel', 'Insignias', 'Calificadas'].map(h => (
                  <th key={h} style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {aprendices.map(a => {
                const calificadas = a.zonasCompletadas.filter(z => calificaciones[`${a.id}-${z}`]?.guardada).length
                return (
                  <tr key={a.id}>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem' }}>{a.nombres} {a.apellidos}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', fontSize: '0.7rem' }}>{a.email}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{a.zonasCompletadas.length}/4</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{a.xpTotal}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textTransform: 'capitalize' }}>{a.nivel}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{a.insignias.length}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{calificadas}/{a.zonasCompletadas.length}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <h2 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Resumen estadístico</h2>
          <ul style={{ fontSize: '0.8rem', lineHeight: '1.8', paddingLeft: '1.25rem' }}>
            <li>Total aprendices: {aprendices.length}</li>
            <li>Ciclo PHVA completo: {phvaCompletos} aprendices</li>
            <li>XP promedio del grupo: {promedioXP} XP</li>
            <li>Zonas completadas promedio: {promedioZonas.toFixed(1)}/4</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
