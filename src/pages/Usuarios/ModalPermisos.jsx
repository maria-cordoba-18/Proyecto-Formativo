import React, { useState, useEffect } from 'react'
import { X, ShieldCheck } from 'lucide-react'

// Lista de vistas/módulos del sistema
const vistasSistema = [
  { id: 'dashboard', nombre: 'Inicio / Dashboard' },
  { id: 'lotes', nombre: 'Lotes' },
  { id: 'produccion', nombre: 'Producción' },
  { id: 'alimentacion', nombre: 'Alimentación' },
  { id: 'diagnostico', nombre: 'Diagnóstico' },
  { id: 'inventario', nombre: 'Inventario' },
  { id: 'usuarios', nombre: 'Gestión de Usuarios' },
  { id: 'exportar', nombre: 'Exportar Datos' }
]

export default function ModalPermisos({ isOpen, onClose, usuario, onGuardarPermisos }) {
  const [permisos, setPermisos] = useState({})

  useEffect(() => {
    if (usuario) {
      // Estado inicial de permisos por defecto o del usuario seleccionado
      const permisosIniciales = usuario.permisos || {
        dashboard: true,
        lotes: true,
        produccion: true,
        alimentacion: true,
        diagnostico: true,
        inventario: true,
        usuarios: usuario.rol === 'Administrador',
        exportar: usuario.rol === 'Administrador'
      }
      setPermisos(permisosIniciales)
    }
  }, [usuario, isOpen])

  if (!isOpen || !usuario) return null

  const handleToggle = (vistaId) => {
    setPermisos(prev => ({
      ...prev,
      [vistaId]: !prev[vistaId]
    }))
  }

  const handleSave = () => {
    onGuardarPermisos(usuario.id, permisos)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* ENCABEZADO */}
        <div className="bg-[#2D8A4E] text-white px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-base font-bold">Gestión de Permisos</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="hover:bg-green-700 p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENIDO DE USUARIO Y PERMISOS */}
        <div className="p-6 space-y-4">
          
          {/* INFO DEL USUARIO */}
          <div className="bg-green-50/60 border border-green-100 rounded-xl p-3 flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500">Usuario asignado:</p>
              <p className="text-sm font-bold text-gray-800">{usuario.nombre}</p>
            </div>
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${usuario.colorBadge}`}>
              {usuario.rol}
            </span>
          </div>

          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider pt-1">
            Accesos a Módulos del Sistema
          </p>

          {/* LISTA DE VISTAS CON SWITCH */}
          <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
            {vistasSistema.map((vista) => {
              const estaActivo = !!permisos[vista.id]

              return (
                <div 
                  key={vista.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-xs font-semibold text-gray-700">
                    {vista.nombre}
                  </span>

                  {/* BOTÓN SWITCH */}
                  <button
                    type="button"
                    onClick={() => handleToggle(vista.id)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      estaActivo ? 'bg-[#3CA360]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                        estaActivo ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              )
            })}
          </div>

          {/* BOTONES DE ACCIÓN */}
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 bg-[#2D8A4E] hover:bg-green-700 text-white font-bold text-xs py-3 rounded-xl transition-all uppercase cursor-pointer shadow-sm"
            >
              GUARDAR PERMISOS
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs py-3 rounded-xl transition-all uppercase cursor-pointer"
            >
              CANCELAR
            </button>
          </div>

        </div>

      </div>
    </div>
  )
}