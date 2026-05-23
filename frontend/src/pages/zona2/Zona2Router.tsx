import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'
import Momento4Procedimental     from './Momento4Procedimental'
import Momento5Decisiones        from './Momento5Decisiones'
import Momento6Evidencia         from './Momento6Evidencia'
import Momento7Retroalimentacion from './Momento7Retroalimentacion'

export default function Zona2Router() {
  return (
    <Routes>
      <Route index element={<Navigate to="m1" replace />} />
      <Route path="m1" element={<Momento1Activacion />} />
      <Route path="m2" element={<Momento2Contextualizacion />} />
      <Route path="m3" element={<Momento3Conceptual />} />
      <Route path="m4" element={<Momento4Procedimental />} />
      <Route path="m5" element={<Momento5Decisiones />} />
      <Route path="m6" element={<Momento6Evidencia />} />
      <Route path="m7" element={<Momento7Retroalimentacion />} />
    </Routes>
  )
}
