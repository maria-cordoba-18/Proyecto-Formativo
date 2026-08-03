import React from 'react'
import { AlertTriangle, X } from 'lucide-react'

export default function ModalConfirmarEliminar({ isOpen, onClose, onConfirmar, loteId }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden text-center p-6 space-y-4 animate-in zoom-in-95 duration-200">
        
        {/* Botón cerrar X */}
        <div className="flex justify-end -mr-2 -mt-2">
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ícono de Advertencia Rojo */}
        <div className="mx-auto w-14 h-14 bg-red-100 rounded-full flex items-center justify-center text-red-500">
          <AlertTriangle className="w-8 h-8" />
        </div>

        {/* Mensaje */}
        <div>
          <h3 className="text-lg font-bold text-gray-800">¿Eliminar Lote #{loteId}?</h3>
          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
            Esta acción eliminará el lote permanentemente de tu registro. Esta operación no se puede deshacer.
          </p>
        </div>

        {/* Botones de Acción */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirmar}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold text-xs py-2.5 rounded-xl shadow-md shadow-red-200 transition-colors cursor-pointer"
          >
            Sí, Eliminar
          </button>
        </div>

      </div>
    </div>
  )
}