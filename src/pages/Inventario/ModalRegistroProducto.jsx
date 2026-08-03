import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function ModalRegistroProducto({ isOpen, onClose, onGuardar, productoAEditar }) {
  const [formData, setFormData] = useState({
    idProducto: 0,
    nombre: '',
    categoria: '',
    costoUnitario: 0,
    ubicacion: '',
    fechaCaducidad: '',
    stockMinimo: 0,
    stockMaximo: 0,
    stockActual: 0
  })

  useEffect(() => {
    if (productoAEditar) {
      setFormData({
        idProducto: productoAEditar.id || 0,
        nombre: productoAEditar.nombre || '',
        categoria: productoAEditar.categoria || '',
        costoUnitario: productoAEditar.costoUnitario || 0,
        ubicacion: productoAEditar.ubicacion || '',
        fechaCaducidad: productoAEditar.fechaCaducidad || '',
        stockMinimo: productoAEditar.stockMinimo || 0,
        stockMaximo: productoAEditar.stockMaximo || 0,
        stockActual: productoAEditar.stockActual || 0
      })
    } else {
      setFormData({
        idProducto: 0,
        nombre: '',
        categoria: '',
        costoUnitario: 0,
        ubicacion: '',
        fechaCaducidad: '',
        stockMinimo: 0,
        stockMaximo: 0,
        stockActual: 0
      })
    }
  }, [productoAEditar, isOpen])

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
            {productoAEditar ? 'Editar Producto' : 'Registro de Producto'}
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
          {/* ID Producto */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">ID producto</label>
            <input
              type="number"
              name="idProducto"
              value={formData.idProducto}
              onChange={handleChange}
              disabled={!!productoAEditar}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20 disabled:bg-gray-100"
            />
          </div>

          {/* Nombre */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required
            />
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Categoría</label>
            <select
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required
            >
              <option value="">Seleccione categoría...</option>
              <option value="Alimento">Alimento</option>
              <option value="Medicamento">Medicamento</option>
              <option value="Insumo">Insumo</option>
              <option value="Empaque">Empaque</option>
            </select>
          </div>

          {/* Costo unitario */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Costo unitario</label>
            <input
              type="number"
              step="0.01"
              name="costoUnitario"
              value={formData.costoUnitario}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
            />
          </div>

          {/* Ubicación y Fecha caducidad (En 2 columnas) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Ubicación</label>
              <input
                type="text"
                name="ubicacion"
                value={formData.ubicacion}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Fecha caducidad</label>
              <input
                type="date"
                name="fechaCaducidad"
                value={formData.fechaCaducidad}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>
          </div>

          {/* Stock mínimo y Stock máximo (En 2 columnas) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Stock mínimo</label>
              <input
                type="number"
                name="stockMinimo"
                value={formData.stockMinimo}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Stock máximo</label>
              <input
                type="number"
                name="stockMaximo"
                value={formData.stockMaximo}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>
          </div>

          {/* Stock actual */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Stock actual</label>
            <input
              type="number"
              name="stockActual"
              value={formData.stockActual}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
            />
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