import React, { useState } from 'react'
import type { FichaAdmin, UsuarioAdmin } from '../data/adminDemo'

interface Props {
  fichas: FichaAdmin[]
  usuarios: UsuarioAdmin[]
  onCrear: (datos: Omit<FichaAdmin, 'id'>) => void
  onEditar: (id: string, datos: Partial<Omit<FichaAdmin, 'id'>>) => void
  onToggle: (id: string) => void
}

interface FormFicha {
  codigo: string
  nombre: string
  instructorId: string
  fechaInicio: string
  fechaFin: string
}

const FORM_VACIO: FormFicha = { codigo: '', nombre: '', instructorId: '', fechaInicio: '', fechaFin: '' }

function FormFichaInline({
  form,
  instructores,
  onChange,
  onGuardar,
  onCancelar,
}: {
  form: FormFicha
  instructores: UsuarioAdmin[]
  onChange: (campo: keyof FormFicha, valor: string) => void
  onGuardar: () => void
  onCancelar: () => void
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border-2 border-sena-verde-medio space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Código *</label>
          <input
            className="input"
            value={form.codigo}
            onChange={e => onChange('codigo', e.target.value)}
            placeholder="DEMO-2025"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Nombre del programa *</label>
          <input
            className="input"
            value={form.nombre}
            onChange={e => onChange('nombre', e.target.value)}
            placeholder="Técnico en Producción Ganadera"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Instructor asignado</label>
          <select
            className="input"
            value={form.instructorId}
            onChange={e => onChange('instructorId', e.target.value)}
          >
            <option value="">— Sin asignar —</option>
            {instructores.map(i => (
              <option key={i.id} value={i.id}>{i.nombres} {i.apellidos}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Fecha inicio</label>
            <input
              type="date"
              className="input"
              value={form.fechaInicio}
              onChange={e => onChange('fechaInicio', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Fecha fin</label>
            <input
              type="date"
              className="input"
              value={form.fechaFin}
              onChange={e => onChange('fechaFin', e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <button onClick={onCancelar} className="btn-secondary text-xs py-1.5 px-4">Cancelar</button>
        <button
          onClick={onGuardar}
          disabled={!form.codigo.trim() || !form.nombre.trim()}
          className="btn-primary text-xs py-1.5 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Guardar
        </button>
      </div>
    </div>
  )
}

export default function TabFichas({ fichas, usuarios, onCrear, onEditar, onToggle }: Props) {
  const [formActivo, setFormActivo] = useState<'nuevo' | string | null>(null)
  const [form, setForm] = useState<FormFicha>(FORM_VACIO)

  const instructores = usuarios.filter(u => u.rol === 'instructor')

  function onChange(campo: keyof FormFicha, valor: string) {
    setForm(p => ({ ...p, [campo]: valor }))
  }

  function abrirNuevo() {
    setFormActivo('nuevo')
    setForm(FORM_VACIO)
  }

  function abrirEditar(ficha: FichaAdmin) {
    setFormActivo(ficha.id)
    setForm({
      codigo: ficha.codigo,
      nombre: ficha.nombre,
      instructorId: ficha.instructorId,
      fechaInicio: ficha.fechaInicio,
      fechaFin: ficha.fechaFin,
    })
  }

  function cancelar() {
    setFormActivo(null)
    setForm(FORM_VACIO)
  }

  function guardar() {
    if (!form.codigo.trim() || !form.nombre.trim()) return
    if (formActivo === 'nuevo') {
      onCrear({
        codigo: form.codigo.trim(),
        nombre: form.nombre.trim(),
        instructorId: form.instructorId,
        aprendices: 0,
        fechaInicio: form.fechaInicio,
        fechaFin: form.fechaFin,
        activa: true,
      })
    } else if (formActivo) {
      onEditar(formActivo, {
        codigo: form.codigo.trim(),
        nombre: form.nombre.trim(),
        instructorId: form.instructorId,
        fechaInicio: form.fechaInicio,
        fechaFin: form.fechaFin,
      })
    }
    cancelar()
  }

  function nombreInstructor(id: string) {
    const u = instructores.find(i => i.id === id)
    return u ? `${u.nombres} ${u.apellidos}` : '—'
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">Fichas de formación</h3>
        <button onClick={abrirNuevo} className="btn-primary text-xs py-1.5 px-4">+ Nueva ficha</button>
      </div>

      {formActivo === 'nuevo' && (
        <FormFichaInline
          form={form}
          instructores={instructores}
          onChange={onChange}
          onGuardar={guardar}
          onCancelar={cancelar}
        />
      )}

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-xs text-lvogs-gris">
              <th className="px-4 py-3 font-semibold">Código</th>
              <th className="px-4 py-3 font-semibold">Programa</th>
              <th className="px-4 py-3 font-semibold">Instructor</th>
              <th className="px-4 py-3 font-semibold">Aprendices</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="px-4 py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {fichas.map(ficha => (
              <React.Fragment key={ficha.id}>
                <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono font-semibold text-xs text-gray-800">{ficha.codigo}</td>
                  <td className="px-4 py-3 text-gray-700">{ficha.nombre}</td>
                  <td className="px-4 py-3 text-gray-700">{nombreInstructor(ficha.instructorId)}</td>
                  <td className="px-4 py-3 text-gray-700">{ficha.aprendices}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${ficha.activa ? 'badge-verde' : 'bg-gray-100 text-gray-500'}`}>
                      {ficha.activa ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => abrirEditar(ficha)}
                        className="text-xs text-lvogs-azul hover:underline font-medium"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => onToggle(ficha.id)}
                        className="text-xs text-gray-500 hover:underline"
                      >
                        {ficha.activa ? 'Desactivar' : 'Activar'}
                      </button>
                    </div>
                  </td>
                </tr>
                {formActivo === ficha.id && (
                  <tr className="bg-gray-50">
                    <td colSpan={6} className="px-4 py-3">
                      <FormFichaInline
                        form={form}
                        instructores={instructores}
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
