import React, { useState } from 'react'
import MainLayout from '@/components/layout/MainLayout'
import { Plus, Search, Stethoscope, Activity, CheckCircle, AlertTriangle } from 'lucide-react'

export default function Diagnostico() {
  const [diagnosticos, setDiagnosticos] = useState([
    {
      id: 1,
      fecha: '2026-07-25',
      estado: 'Resuelto',
      tipo: 'Enfermedad',
      lote: 'Lote #3',
      cantAves: 0,
      descripcion: 'Semurio',
      tratamiento: 'Darmedicamentounavezaldia',
      medicamento: 'Acetaminofen'
    }
  ])

  const [busqueda, setBusqueda] = useState('')

  // Cálculos dinámicos para las 4 tarjetas
  const totalDiagnosticos = diagnosticos.length
  const casosActivos = diagnosticos.filter(d => d.estado === 'Activo').length
  const casosResueltos = diagnosticos.filter(d => d.estado === 'Resuelto').length
  const avesAfectadas = diagnosticos.reduce((acc, curr) => acc + Number(curr.cantAves || 0), 0)

  const diagnosticosFiltrados = diagnosticos.filter(d => 
    d.tipo.toLowerCase().includes(busqueda.toLowerCase()) ||
    d.lote.toLowerCase().includes(busqueda.toLowerCase()) ||
    d.descripcion.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        
        {/* ENCABEZADO */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Control de diagnóstico</h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitoreo y seguimiento de diagnósticos médicos en las aves.
          </p>
        </div>

        {/* 4 TARJETAS KPI (GRID DE 4 COLUMNAS) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Tarjeta 1: Total Diagnósticos */}
          <div className="bg-white p-5 rounded-2xl shadow-xs border-l-4 border-[#00A3E0] flex flex-col justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              TOTAL DIAGNÓSTICOS
            </span>
            <div className="text-3xl font-extrabold text-gray-800 mt-2">
              {totalDiagnosticos}
            </div>
          </div>

          {/* Tarjeta 2: Casos Activos */}
          <div className="bg-white p-5 rounded-2xl shadow-xs border-l-4 border-[#8B5CF6] flex flex-col justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              CASOS ACTIVOS
            </span>
            <div className="text-3xl font-extrabold text-gray-800 mt-2">
              {casosActivos}
            </div>
          </div>

          {/* Tarjeta 3: Casos Resueltos */}
          <div className="bg-white p-5 rounded-2xl shadow-xs border-l-4 border-[#10B981] flex flex-col justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              CASOS RESUELTOS
            </span>
            <div className="text-3xl font-extrabold text-gray-800 mt-2">
              {casosResueltos}
            </div>
          </div>

          {/* Tarjeta 4: Aves Afectadas */}
          <div className="bg-white p-5 rounded-2xl shadow-xs border-l-4 border-[#F59E0B] flex flex-col justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              AVES AFECTADAS
            </span>
            <div className="text-3xl font-extrabold text-gray-800 mt-2">
              {avesAfectadas}
            </div>
          </div>

        </div>

        {/* BARRA DE BÚSQUEDA Y BOTÓN DE REGISTRO */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text"
              placeholder="Buscar..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full bg-white pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#10B981]/50"
            />
          </div>

          <button className="w-full sm:w-auto bg-[#10B981] hover:bg-emerald-600 text-white font-bold px-5 py-2.5 rounded-xl shadow-xs flex items-center justify-center gap-2 text-xs tracking-wider uppercase transition-all">
            <Plus className="w-4 h-4 stroke-[3]" />
            REGISTRAR DIAGNÓSTICO
          </button>
        </div>

        {/* TABLA DE HISTORIAL */}
        <div className="bg-white rounded-2xl shadow-xs border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-bold text-gray-800 text-sm">Historial diagnóstico</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold uppercase border-b border-gray-100">
                <tr>
                  <th className="p-4">Fecha</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4">Tipo</th>
                  <th className="p-4">Lote</th>
                  <th className="p-4">Cant. aves</th>
                  <th className="p-4">Descripción</th>
                  <th className="p-4">Tratamiento</th>
                  <th className="p-4">Medicamento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {diagnosticosFiltrados.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    <td className="p-4">{item.fecha}</td>
                    <td className="p-4">
                      <span className="bg-[#10B981] text-white px-3 py-1 rounded-full text-[10px] font-bold">
                        {item.estado}
                      </span>
                    </td>
                    <td className="p-4">{item.tipo}</td>
                    <td className="p-4">{item.lote}</td>
                    <td className="p-4">{item.cantAves}</td>
                    <td className="p-4">{item.descripcion}</td>
                    <td className="p-4">{item.tratamiento}</td>
                    <td className="p-4">{item.medicamento}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </MainLayout>
  )
}