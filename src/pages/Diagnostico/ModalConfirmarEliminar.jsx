import React from 'react'
import { AlertTriangle, X } from 'lucide-react'

export default function ModalConfirmarEliminar({ isOpen, onClose, onConfirmar, registroId }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
        
        {/* Encabezado con Botón Cerrar */}
        <div className="p-4 flex justify-end">
          <button 
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido */}
        <div className="px-6 pb-6 text-center">
          <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <h3 className="text-lg font-bold text-gray-800 mb-1">¿Eliminar diagnóstico?</h3>
          <p className="text-xs text-gray-500 mb-6">
            ¿Estás seguro de que deseas eliminar el registro de diagnóstico <strong className="text-gray-700">#{registroId}</strong>? Esta acción no se puede deshacer.
          </p>

          {/* Botones de Acción */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs py-3 rounded-xl transition-colors uppercase cursor-pointer"
            >
              CANCELAR
            </button>
            <button
              type="button"
              onClick={onConfirmar}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3 rounded-xl transition-colors uppercase cursor-pointer"
            >
              ELIMINAR
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}