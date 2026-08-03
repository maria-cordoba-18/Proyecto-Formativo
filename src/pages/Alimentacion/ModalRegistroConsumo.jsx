import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function ModalRegistroConsumo({ isOpen, onClose, onGuardar, datosIniciales }) {
  if (!isOpen) return null

  const [formData, setFormData] = useState({
    idConsumo: 0,
    fecha: '2026-07-25',
    lote: '',
    alimento: '',
    cantidad: 0,
    unidad: 'kg',
    turno: 'Semanal',
    observaciones: ''
  })

  // Cargar datos si se pasa un registro para editar
  useEffect(() => {
    if (datosIniciales) {
      setFormData(datosIniciales)
    } else {
      setFormData({
        idConsumo: 0,
        fecha: '2026-07-25',
        lote: '',
        alimento: '',
        cantidad: 0,
        unidad: 'kg',
        turno: 'Semanal',
        observaciones: ''
      })
    }
  }, [datosIniciales, isOpen])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onGuardar) onGuardar(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Encabezado Verde */}
        <div className="bg-[#10B981] px-6 py-4 flex justify-between items-center text-white">
          <h3 className="font-bold text-lg tracking-wide">
            {datosIniciales ? 'Editar Consumo' : 'Registro de Consumo'}
          </h3>
          <button 
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors cursor-pointer p-0.5"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Formulario con Scroll Interno */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-left">
          
          {/* ID Consumo */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">ID consumo</label>
            <input 
              type="number"
              name="idConsumo"
              value={formData.idConsumo}
              onChange={handleChange}
              disabled={!!datosIniciales}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500 disabled:opacity-60"
            />
          </div>

          {/* Fecha */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Fecha</label>
            <input 
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          {/* Lote */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Lote</label>
            <select
              name="lote"
              value={formData.lote}
              onChange={handleChange}
              className="w-full bg-slate-100/70 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500 cursor-pointer"
            >
              <option value="">Seleccionar lote...</option>
              <option value="Lote #1">Lote #1</option>
              <option value="Lote #2">Lote #2</option>
              <option value="Lote #3">Lote #3</option>
            </select>
          </div>

          {/* Alimento */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Alimento</label>
            <select
              name="alimento"
              value={formData.alimento}
              onChange={handleChange}
              className="w-full bg-slate-100/70 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500 cursor-pointer"
            >
              <option value="">Seleccionar alimento...</option>
              <option value="Concentrado Fase 1">Concentrado Fase 1</option>
              <option value="Concentrado Fase 2">Concentrado Fase 2</option>
              <option value="Maíz Molido">Maíz Molido</option>
            </select>
          </div>

          {/* Cantidad y Unidad */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Cantidad</label>
              <input 
                type="number"
                name="cantidad"
                min="0"
                value={formData.cantidad}
                onChange={handleChange}
                className="w-full bg-slate-50/50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Unidad</label>
              <select
                name="unidad"
                value={formData.unidad}
                onChange={handleChange}
                className="w-full bg-slate-100/70 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500 cursor-pointer"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
                <option value="bultos">bultos</option>
              </select>
            </div>
          </div>

          {/* Turno */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Turno</label>
            <select
              name="turno"
              value={formData.turno}
              onChange={handleChange}
              className="w-full bg-slate-100/70 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500 cursor-pointer"
            >
              <option value="Semanal">Semanal</option>
              <option value="Mañana">Mañana</option>
              <option value="Tarde">Tarde</option>
              <option value="Diario">Diario</option>
            </select>
          </div>

          {/* Observaciones */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Observaciones</label>
            <textarea
              name="observaciones"
              rows={2}
              value={formData.observaciones}
              onChange={handleChange}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-lg p-3 text-xs font-medium text-slate-700 focus:outline-none focus:bg-white focus:border-emerald-500 resize-none"
            />
          </div>

          {/* Botones de Acción */}
          <div className="flex gap-3 pt-3">
            <button
              type="submit"
              className="flex-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-xs py-3 rounded-xl transition-colors uppercase cursor-pointer"
            >
              GUARDAR
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold text-xs py-3 rounded-xl transition-colors uppercase cursor-pointer"
            >
              CANCELAR
            </button>
          </div>

        </form>

      </div>
    </div>
  )
}