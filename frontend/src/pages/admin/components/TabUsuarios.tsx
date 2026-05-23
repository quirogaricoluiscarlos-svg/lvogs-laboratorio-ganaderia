import React, { useState } from 'react'
import type { FichaAdmin, UsuarioAdmin } from '../data/adminDemo'
import type { FiltroRol } from '../hooks/usePanelAdmin'

interface Props {
  usuarios: UsuarioAdmin[]
  fichas: FichaAdmin[]
  filtroRol: FiltroRol
  onSetFiltro: (f: FiltroRol) => void
  onCrear: (datos: Omit<UsuarioAdmin, 'id'>) => void
  onEditar: (id: string, datos: Partial<Omit<UsuarioAdmin, 'id'>>) => void
  onToggle: (id: string) => void
}

interface FormUsuario {
  nombres: string
  apellidos: string
  email: string
  documento: string
  rol: 'aprendiz' | 'instructor' | 'admin'
  fichaId: string
}

const FORM_VACIO: FormUsuario = {
  nombres: '', apellidos: '', email: '', documento: '', rol: 'aprendiz', fichaId: '',
}

const ROL_BADGE: Record<string, string> = {
  aprendiz:   'bg-gray-100 text-gray-600',
  instructor: 'bg-blue-100 text-lvogs-azul',
  admin:      'bg-purple-100 text-purple-700',
}

const FILTROS: { id: FiltroRol; label: string }[] = [
  { id: 'todos',      label: 'Todos'      },
  { id: 'aprendiz',   label: 'Aprendiz'   },
  { id: 'instructor', label: 'Instructor' },
  { id: 'admin',      label: 'Admin'      },
]

function FormUsuarioInline({
  form,
  fichas,
  onChange,
  onGuardar,
  onCancelar,
}: {
  form: FormUsuario
  fichas: FichaAdmin[]
  onChange: (campo: keyof FormUsuario, valor: string) => void
  onGuardar: () => void
  onCancelar: () => void
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border-2 border-sena-verde-medio space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Nombres</label>
          <input className="input" value={form.nombres} onChange={e => onChange('nombres', e.target.value)} placeholder="Ana" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Apellidos</label>
          <input className="input" value={form.apellidos} onChange={e => onChange('apellidos', e.target.value)} placeholder="García" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
          <input className="input" type="email" value={form.email} onChange={e => onChange('email', e.target.value)} placeholder="usuario@sena.edu.co" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Documento</label>
          <input className="input" value={form.documento} onChange={e => onChange('documento', e.target.value)} placeholder="1001234567" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Rol</label>
          <select className="input" value={form.rol} onChange={e => onChange('rol', e.target.value)}>
            <option value="aprendiz">Aprendiz</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Ficha asignada</label>
          <select className="input" value={form.fichaId} onChange={e => onChange('fichaId', e.target.value)}>
            <option value="">— Sin ficha —</option>
            {fichas.map(f => (
              <option key={f.id} value={f.id}>{f.codigo} — {f.nombre}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <button onClick={onCancelar} className="btn-secondary text-xs py-1.5 px-4">Cancelar</button>
        <button
          onClick={onGuardar}
          disabled={!form.nombres.trim() || !form.email.trim()}
          className="btn-primary text-xs py-1.5 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Guardar
        </button>
      </div>
    </div>
  )
}

export default function TabUsuarios({ usuarios, fichas, filtroRol, onSetFiltro, onCrear, onEditar, onToggle }: Props) {
  const [formActivo, setFormActivo] = useState<'nuevo' | string | null>(null)
  const [form, setForm] = useState<FormUsuario>(FORM_VACIO)

  function onChange(campo: keyof FormUsuario, valor: string) {
    setForm(p => ({ ...p, [campo]: valor }))
  }

  function abrirNuevo() {
    setFormActivo('nuevo')
    setForm(FORM_VACIO)
  }

  function abrirEditar(u: UsuarioAdmin) {
    setFormActivo(u.id)
    setForm({
      nombres: u.nombres, apellidos: u.apellidos,
      email: u.email, documento: u.documento,
      rol: u.rol, fichaId: u.fichaId,
    })
  }

  function cancelar() {
    setFormActivo(null)
    setForm(FORM_VACIO)
  }

  function guardar() {
    if (!form.nombres.trim() || !form.email.trim()) return
    if (formActivo === 'nuevo') {
      onCrear({ ...form, activo: true })
    } else if (formActivo) {
      onEditar(formActivo, form)
    }
    cancelar()
  }

  function nombreFicha(fichaId: string) {
    const f = fichas.find(x => x.id === fichaId)
    return f ? f.codigo : '—'
  }

  const usuariosFiltrados = filtroRol === 'todos'
    ? usuarios
    : usuarios.filter(u => u.rol === filtroRol)

  return (
    <div className="space-y-4">
      {/* Filtro pills + botón nuevo */}
      <div className="flex items-center gap-2 flex-wrap">
        {FILTROS.map(f => (
          <button
            key={f.id}
            onClick={() => onSetFiltro(f.id)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filtroRol === f.id
                ? 'bg-sena-verde text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
        <div className="ml-auto">
          <button onClick={abrirNuevo} className="btn-primary text-xs py-1.5 px-4">+ Nuevo usuario</button>
        </div>
      </div>

      {formActivo === 'nuevo' && (
        <FormUsuarioInline
          form={form}
          fichas={fichas}
          onChange={onChange}
          onGuardar={guardar}
          onCancelar={cancelar}
        />
      )}

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-xs text-lvogs-gris">
              <th className="px-4 py-3 font-semibold">Nombre</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Documento</th>
              <th className="px-4 py-3 font-semibold">Rol</th>
              <th className="px-4 py-3 font-semibold">Ficha</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="px-4 py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.map(u => (
              <React.Fragment key={u.id}>
                <tr className={`border-b border-gray-100 transition-colors ${u.activo ? 'hover:bg-gray-50' : 'opacity-50'}`}>
                  <td className="px-4 py-3 font-medium text-gray-800">{u.nombres} {u.apellidos}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{u.email}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{u.documento}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${ROL_BADGE[u.rol]}`}>{u.rol}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{nombreFicha(u.fichaId)}</td>
                  <td className="px-4 py-3">
                    {u.activo
                      ? <span className="badge badge-verde">Activo</span>
                      : <span className="badge bg-gray-100 text-gray-500">Inactivo</span>
                    }
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button onClick={() => abrirEditar(u)} className="text-xs text-lvogs-azul hover:underline font-medium">
                        Editar
                      </button>
                      <button onClick={() => onToggle(u.id)} className="text-xs text-gray-500 hover:underline">
                        {u.activo ? 'Desactivar' : 'Activar'}
                      </button>
                    </div>
                  </td>
                </tr>
                {formActivo === u.id && (
                  <tr className="bg-gray-50">
                    <td colSpan={7} className="px-4 py-3">
                      <FormUsuarioInline
                        form={form}
                        fichas={fichas}
                        onChange={onChange}
                        onGuardar={guardar}
                        onCancelar={cancelar}
                      />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
