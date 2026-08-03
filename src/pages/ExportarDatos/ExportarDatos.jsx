import React from 'react'
import MainLayout from '@/components/layout/MainLayout'
import { 
  ClipboardList, 
  Package, 
  DollarSign, 
  Bird, 
  TrendingUp, 
  BarChart3, 
  Download, 
  Pin 
} from 'lucide-react'

// Opciones de exportación de reportes
const opcionesReportes = [
  {
    id: 'clasificacion',
    titulo: 'Clasificación',
    descripcion: 'Registros de categorización de huevos.',
    icono: ClipboardList,
    colorBorde: 'border-amber-400',
    colorIcono: 'text-amber-500 bg-amber-50'
  },
  {
    id: 'inventario',
    titulo: 'Inventario',
    descripcion: 'Control de stock y suministros.',
    icono: Package,
    colorBorde: 'border-blue-500',
    colorIcono: 'text-blue-500 bg-blue-50'
  },
  {
    id: 'insumos',
    titulo: 'Insumos',
    descripcion: 'Registro de gastos e insumos.',
    icono: DollarSign,
    colorBorde: 'border-purple-500',
    colorIcono: 'text-purple-500 bg-purple-50'
  },
  {
    id: 'lotes',
    titulo: 'Lotes',
    descripcion: 'Información detallada de aves.',
    icono: Bird,
    colorBorde: 'border-emerald-500',
    colorIcono: 'text-emerald-500 bg-emerald-50'
  },
  {
    id: 'produccion',
    titulo: 'Producción',
    descripcion: 'Control de producción diaria.',
    icono: TrendingUp,
    colorBorde: 'border-orange-400',
    colorIcono: 'text-orange-500 bg-orange-50'
  },
  {
    id: 'resumen',
    titulo: 'Resumen',
    descripcion: 'Exportación masiva del sistema.',
    icono: BarChart3,
    colorBorde: 'border-red-500',
    colorIcono: 'text-red-500 bg-red-50'
  }
]

export default function ExportarDatos() {

  const handleDescargar = (reporteId) => {
    // Simulación de descarga de archivo CSV
    console.log(`Descargando reporte: ${reporteId}`)
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        
        {/* ENCABEZADO */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Centro de reportes</h1>
          <p className="text-sm text-gray-400 mt-1">
            Exporta registros operativos de la unidad avícola.
          </p>
        </div>

        {/* GRID DE REPORTE DE DATOS (6 Tarjetas) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {opcionesReportes.map((item) => {
            const IconoComponente = item.icono
            return (
              <div 
                key={item.id}
                className={`bg-white rounded-2xl p-6 shadow-sm border-l-4 ${item.colorBorde} border-y border-r border-gray-100 flex flex-col justify-between hover:shadow-md transition-all`}
              >
                <div>
                  {/* Icono de tarjeta */}
                  <div className={`w-10 h-10 rounded-xl ${item.colorIcono} flex items-center justify-center mb-3`}>
                    <IconoComponente className="w-5 h-5" />
                  </div>

                  {/* Título y Descripción */}
                  <h3 className="text-base font-bold text-gray-800">{item.titulo}</h3>
                  <p className="text-xs text-gray-400 mt-1 mb-6">
                    {item.descripcion}
                  </p>
                </div>

                {/* Botón Descargar CSV */}
                <button
                  onClick={() => handleDescargar(item.id)}
                  className="w-full bg-[#10B981] hover:bg-emerald-600 text-white font-semibold py-2.5 px-4 rounded-xl shadow-sm flex items-center justify-center gap-2 text-xs transition-all uppercase tracking-wide"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  DESCARGAR CSV
                </button>
              </div>
            )
          })}
        </div>

        {/* BARRA INFORMATIVA INFERIOR */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500 text-center font-medium">
          <Pin className="w-4 h-4 text-gray-400 rotate-45 shrink-0" />
          <span>Los reportes se exportan en formato CSV. Selecciona una opción para comenzar.</span>
        </div>

      </div>
    </MainLayout>
  )
}