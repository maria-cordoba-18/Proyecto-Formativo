import React, { useState } from 'react'
import { X, Package } from 'lucide-react'

export default function ModalClasificacionManual({ isOpen, onClose, onGuardar, loteSeleccionado }) {
  if (!isOpen) return null

  // Estado con los campos que se ven en la imagen
  const [formData, setFormData] = useState({
    recolector: 'Invitado',
    fechaIngreso: '2026-07-25',
    jumbo: 0,
    aaa: 0,
    aa: 0,
    a: 0,
    b: 0,
    c: 0
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onGuardar) onGuardar(formData)
    onClose()
  }

  // Si no hay un lote pasado como prop, mostramos uno por defecto
  const infoLote = loteSeleccionado || {
    id: 3,
    raza: 'Isa-Brown',
    fecha: '25/07/2026'
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Encabezado */}
        <div className="p-5 pb-2 flex justify-between items-center">
          <h3 className="font-extrabold text-xl text-slate-800">Clasificación Manual</h3>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formulario con Scroll Interno */}
        <form onSubmit={handleSubmit} className="p-5 pt-2 space-y-4 max-h-[75vh] overflow-y-auto text-left">
          
          {/* Card Lote Seleccionado (Fondo verde claro) */}
          <div className="bg-emerald-50/80 border border-emerald-100 rounded-xl p-3 flex items-center gap-2 text-emerald-800 text-xs font-bold">
            <Package className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Lote #{infoLote.id} - {infoLote.raza} ({infoLote.fecha})</span>
          </div>

          {/* Campo Recolector */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Recolector</label>
            <input 
              type="text"
              name="recolector"
              value={formData.recolector}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-600 focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          {/* Campo Fecha Ingreso */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Fecha ingreso</label>
            <input 
              type="date"
              name="fechaIngreso"
              value={formData.fechaIngreso}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-600 focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          {/* Subtítulo Sección */}
          <div className="pt-1">
            <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wide">Clasificación por peso</h4>
          </div>

          {/* Jumbo >70gr */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Jumbo &gt;70gr</label>
            <input 
              type="number"
              name="jumbo"
              min="0"
              value={formData.jumbo}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          {/* AAA 67-77gr */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">AAA 67–77gr</label>
            <input 
              type="number"
              name="aaa"
              min="0"
              value={formData.aaa}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          {/* AA 60-66gr */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">AA 60–66gr</label>
            <input 
              type="number"
              name="aa"
              min="0"
              value={formData.aa}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          {/* A 53-59gr */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">A 53–59gr</label>
            <input 
              type="number"
              name="a"
              min="0"
              value={formData.a}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          {/* Botones de Acción (Estilo del Figma) */}
          <div className="flex gap-3 pt-3">
            <button
              type="submit"
              className="flex-1 bg-[#008A32] hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl transition-colors cursor-pointer"
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold text-xs py-3 rounded-xl transition-colors cursor-pointer"
            >
              Cancelar
            </button>
          </div>

        </form>

      </div>
    </div>
  )
}