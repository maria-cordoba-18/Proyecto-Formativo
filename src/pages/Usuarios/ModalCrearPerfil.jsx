import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function ModalCrearPerfil({ isOpen, onClose, onGuardar, usuarioAEditar }) {
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    documento: '',
    telefono: '',
    direccion: '',
    email: '',
    rol: 'Usuario',
    password: ''
  })

  useEffect(() => {
    if (usuarioAEditar) {
      setFormData({
        nombres: usuarioAEditar.nombres || '',
        apellidos: usuarioAEditar.apellidos || '',
        documento: usuarioAEditar.documento || '',
        telefono: usuarioAEditar.telefono || '',
        direccion: usuarioAEditar.direccion || '',
        email: usuarioAEditar.email || '',
        rol: usuarioAEditar.rol || 'Usuario',
        password: '' // Se deja vacío por seguridad al editar
      })
    } else {
      setFormData({
        nombres: '',
        apellidos: '',
        documento: '',
        telefono: '',
        direccion: '',
        email: '',
        rol: 'Usuario',
        password: ''
      })
    }
  }, [usuarioAEditar, isOpen])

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
        
        {/* ENCABEZADO VERDE IGUAL A TU IMAGEN */}
        <div className="bg-[#10B981] text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-bold">
            {usuarioAEditar ? 'Editar Perfil' : 'Crear Nuevo Perfil'}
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
          
          {/* Nombres y Apellidos en 2 Columnas */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Nombres</label>
              <input
                type="text"
                name="nombres"
                value={formData.nombres}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Apellidos</label>
              <input
                type="text"
                name="apellidos"
                value={formData.apellidos}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
                required
              />
            </div>
          </div>

          {/* Documento de Identidad */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Documento de Identidad</label>
            <input
              type="text"
              name="documento"
              value={formData.documento}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required
            />
          </div>

          {/* Número de Teléfono */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Número de Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
            />
          </div>

          {/* Dirección de Residencia */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Dirección de Residencia</label>
            <input
              type="text"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
            />
          </div>

          {/* Correo Electrónico */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Correo Electrónico</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required
            />
          </div>

          {/* Asignación de Rol */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Asignación de Rol</label>
            <select
              name="rol"
              value={formData.rol}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
            >
              <option value="Usuario">Usuario</option>
              <option value="Administrador">Administrador</option>
              <option value="Operario">Operario</option>
              <option value="Veterinario">Veterinario</option>
            </select>
          </div>

          {/* Contraseña del Sistema */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Contraseña del Sistema</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={usuarioAEditar ? '•••••••• (Dejar en blanco para conservar)' : ''}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              required={!usuarioAEditar}
            />
          </div>

          {/* BOTONES DE ACCIÓN (IGUAL A TU IMAGEN) */}
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="submit"
              className="flex-1 bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-xs py-3 rounded-xl transition-all uppercase cursor-pointer"
            >
              REGISTRAR USUARIO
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