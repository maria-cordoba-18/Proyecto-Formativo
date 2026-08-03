import React from 'react'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'

export default function Alert({ tipo = 'info', mensaje }) {
  if (!mensaje) return null

  const estilos = {
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200 icon-emerald',
    error: 'bg-red-50 text-red-800 border-red-200 icon-red',
    info: 'bg-blue-50 text-blue-800 border-blue-200 icon-blue'
  }

  const iconos = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-600 shrink-0" />
  }

  return (
    <div className={`flex items-center gap-3 p-4 rounded-xl border text-sm font-medium ${estilos[tipo]}`}>
      {iconos[tipo]}
      <span>{mensaje}</span>
    </div>
  )
}