import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function ModalRegistroDiagnostico({ isOpen, onClose, onGuardar, diagnosticoAEditar }) {
  const [formData, setFormData] = useState({
    fecha: '2026-07-25',
    tipo: '',
    lote: '',
    descripcion: '',
    tratamiento: '',
    medicamento: ''
  })

  useEffect(() => {
    if (diagnosticoAEditar) {
      setFormData({
        fecha: diagnosticoAEditar.fecha || '2026-07-25',
        tipo: diagnosticoAEditar.tipo || '',
        lote: diagnosticoAEditar.lote || '',
        descripcion: diagnosticoAEditar.descripcion || '',
        tratamiento: diagnosticoAEditar.tratamiento || '',
        medicamento: diagnosticoAEditar.medicamento || ''
      })
    } else {
      setFormData({
        fecha: '2026-07-25',
        tipo: '',
        lote: '',
        descripcion: '',
        tratamiento: '',
        medicamento: ''
      })
    }
  }, [diagnosticoAEditar, isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onGuardar(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* ENCABEZADO VERDE IGUAL A TU DISEÑO */}
        <div className="bg-[#10B981] text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-bold">
            {diagnosticoAEditar ? 'Editar Diagnóstico' : 'Registro Diagnóstico'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="hover:bg-emerald-600 p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Fecha */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Fecha</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required
            />
          </div>

          {/* Tipo */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Tipo</label>
            <select
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required
            >
              <option value="">Seleccione tipo...</option>
              <option value="Preventivo">Preventivo</option>
              <option value="Correctivo">Correctivo</option>
              <option value="Rutina">Rutina</option>
            </select>
          </div>

          {/* Lote */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Lote</label>
            <select
              name="lote"
              value={formData.lote}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required
            >
              <option value="">Seleccione lote...</option>
              <option value="Lote #1">Lote #1</option>
              <option value="Lote #2">Lote #2</option>
              <option value="Lote #3">Lote #3</option>
            </select>
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Descripción</label>
            <textarea
              name="descripcion"
              rows={3}
              value={formData.descripcion}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20 resize-none"
              placeholder="Escriba la descripción..."
            />
          </div>

          {/* Tratamiento */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Tratamiento</label>
            <textarea
              name="tratamiento"
              rows={3}
              value={formData.tratamiento}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20 resize-none"
              placeholder="Escriba el tratamiento..."
            />
          </div>

          {/* Medicamento */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Medicamento</label>
            <select
              name="medicamento"
              value={formData.medicamento}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
            >
              <option value="">Seleccione medicamento...</option>
              <option value="Antibiótico A">Antibiótico A</option>
              <option value="Vitamina C">Vitamina C</option>
              <option value="Desparasitante B">Desparasitante B</option>
            </select>
          </div>

          {/* BOTONES DE ACCIÓN */}
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="submit"
              className="flex-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-xs py-3 rounded-xl transition-all uppercase cursor-pointer"
            >
              GUARDAR
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs py-3 rounded-xl transition-all uppercase cursor-pointer"
            >
              CANCELAR
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}