import React from 'react'

export default function Loader({ texto = 'Cargando datos...' }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-3">
      <div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
      <p className="text-sm font-medium text-gray-500">{texto}</p>
    </div>
  )
}