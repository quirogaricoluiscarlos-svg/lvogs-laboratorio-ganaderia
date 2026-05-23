import { useState } from 'react'
import {
  FICHAS_DEMO,
  USUARIOS_DEMO,
  CONFIG_INICIAL,
  type FichaAdmin,
  type UsuarioAdmin,
  type ConfigPlataforma,
} from '../data/adminDemo'

export type Tab = 'estadisticas' | 'fichas' | 'usuarios' | 'sistema'
export type FiltroRol = 'todos' | 'aprendiz' | 'instructor' | 'admin'

export function usePanelAdmin() {
  const [tab, setTab] = useState<Tab>('estadisticas')
  const [fichas, setFichas] = useState<FichaAdmin[]>(FICHAS_DEMO)
  const [usuarios, setUsuarios] = useState<UsuarioAdmin[]>(USUARIOS_DEMO)
  const [filtroRol, setFiltroRol] = useState<FiltroRol>('todos')
  const [config, setConfig] = useState<ConfigPlataforma>(CONFIG_INICIAL)
  const [fichaEditando, setFichaEditando] = useState<string | null>(null)
  const [usuarioEditando, setUsuarioEditando] = useState<string | null>(null)

  function crearFicha(datos: Omit<FichaAdmin, 'id'>) {
    setFichas(prev => [{ ...datos, id: `f-${Date.now()}` }, ...prev])
  }

  function editarFicha(id: string, datos: Partial<Omit<FichaAdmin, 'id'>>) {
    setFichas(prev => prev.map(f => f.id === id ? { ...f, ...datos } : f))
  }

  function toggleFicha(id: string) {
    setFichas(prev => prev.map(f => f.id === id ? { ...f, activa: !f.activa } : f))
  }

  function crearUsuario(datos: Omit<UsuarioAdmin, 'id'>) {
    setUsuarios(prev => [{ ...datos, id: `u-${Date.now()}` }, ...prev])
  }

  function editarUsuario(id: string, datos: Partial<Omit<UsuarioAdmin, 'id'>>) {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, ...datos } : u))
  }

  function toggleUsuario(id: string) {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, activo: !u.activo } : u))
  }

  return {
    tab, setTab,
    fichas, crearFicha, editarFicha, toggleFicha,
    usuarios, crearUsuario, editarUsuario, toggleUsuario,
    filtroRol, setFiltroRol,
    config, setConfig,
    fichaEditando, setFichaEditando,
    usuarioEditando, setUsuarioEditando,
  }
}
