import { useNavigate } from 'react-router-dom'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-lvogs-bg flex items-center justify-center">
      <div className="card p-10 max-w-sm text-center">
        <div className="text-5xl mb-4">🐄</div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Página no encontrada</h2>
        <p className="text-sm text-lvogs-gris mb-6">
          Esta ruta no existe en el laboratorio virtual.
        </p>
        <button className="btn-primary" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </div>
    </div>
  )
}
