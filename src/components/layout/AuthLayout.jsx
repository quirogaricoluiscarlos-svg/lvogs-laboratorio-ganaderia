export default function AuthLayout({ children, intro }) {
  return (
    <main className="auth-layout">
      <section className="auth-shell" aria-label="Acceso a LVOGS">
        <div className="hero-panel">
          <span className="badge badge--success">FASE 1</span>
          <h1>LVOGS</h1>
          <p>
            Laboratorio Virtual de Operaciones Ganaderas Sostenibles para
            diagnosticar, planear, analizar y mejorar una finca laboratorio.
          </p>
          {intro}
        </div>
        {children}
      </section>
    </main>
  )
}
