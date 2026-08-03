import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function ModalRegistroLote({ isOpen, onClose, onGuardar, loteAEditar }) {
  if (!isOpen) return null

  const [formData, setFormData] = useState({
    idLote: '',
    fechaIngreso: '2026-07-25',
    cantidadGallinas: '',
    raza: '',
    granjaOrigen: '',
    estadoLote: 'Activo',
    observaciones: ''
  })

  // Cargar datos en el formulario si es una edición, o limpiarlo si es creación
  useEffect(() => {
    if (loteAEditar) {
      setFormData({
        idLote: loteAEditar.id || '',
        fechaIngreso: loteAEditar.fecha || '2026-07-25',
        cantidadGallinas: loteAEditar.cantidad || '',
        raza: loteAEditar.raza || '',
        granjaOrigen: loteAEditar.origen || '',
        estadoLote: loteAEditar.estado || 'Activo',
        observaciones: loteAEditar.observaciones || ''
      })
    } else {
      setFormData({
        idLote: '',
        fechaIngreso: '2026-07-25',
        cantidadGallinas: '',
        raza: '',
        granjaOrigen: '',
        estadoLote: 'Activo',
        observaciones: ''
      })
    }
  }, [loteAEditar, isOpen])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onGuardar(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Encabezado Verde */}
        <div className="bg-[#10B981] px-5 py-3.5 flex justify-between items-center text-white">
          <h3 className="font-bold text-base">
            {loteAEditar ? 'Editar Lote' : 'Registro de Lote'}
          </h3>
          <button 
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/10 p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 max-h-[80vh] overflow-y-auto text-left">
          
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">ID Lote</label>
            <input 
              type="number"
              name="idLote"
              value={formData.idLote}
              onChange={handleChange}
              disabled={!!loteAEditar} // Si está editando, desactiva la edición del ID
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium focus:bg-white focus:outline-none focus:border-[#10B981] disabled:bg-gray-100 disabled:text-gray-400"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Fecha ingreso</label>
            <input 
              type="text"
              name="fechaIngreso"
              value={formData.fechaIngreso}
              onChange={handleChange}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#10B981]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Cantidad de gallinas</label>
            <input 
              type="number"
              name="cantidadGallinas"
              value={formData.cantidadGallinas}
              onChange={handleChange}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#10B981]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Raza</label>
            <input 
              type="text"
              name="raza"
              placeholder="Ej. Isa-Brown"
              value={formData.raza}
              onChange={handleChange}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Granja Origen</label>
            <input 
              type="text"
              name="granjaOrigen"
              value={formData.granjaOrigen}
              onChange={handleChange}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Estado del lote</label>
            <select
              name="estadoLote"
              value={formData.estadoLote}
              onChange={handleChange}
              className="w-full bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#10B981]"
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
              <option value="Pensionado">Pensionado</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Observaciones</label>
            <textarea 
              name="observaciones"
              rows="2"
              value={formData.observaciones}
              onChange={handleChange}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#10B981] resize-none"
            />
          </div>

          <div className="flex gap-2 pt-3">
            <button
              type="submit"
              className="flex-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-xs py-2.5 rounded-lg transition-colors uppercase tracking-wider cursor-pointer"
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold text-xs py-2.5 rounded-lg transition-colors uppercase tracking-wider cursor-pointer"
            >
              Cancelar
            </button>
          </div>

        </form>

      </div>
    </div>
  )
}