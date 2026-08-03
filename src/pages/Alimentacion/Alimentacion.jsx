import React, { useState } from 'react'
import MainLayout from '@/components/layout/MainLayout'
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Utensils, Calendar } from 'lucide-react'
import ModalRegistroConsumo from './ModalRegistroConsumo'
import ModalConfirmarEliminar from './ModalConfirmarEliminar'

const consumosIniciales = [
  {
    id: 1,
    fecha: '25/07/2026',
    lote: 'Lote #3',
    alimento: 'Concentrado Fase 1',
    cantidad: 120,
    unidad: 'kg',
    turno: 'Semanal',
    observaciones: 'Consumo normal en la mañana'
  },
  {
    id: 2,
    fecha: '24/07/2026',
    lote: 'Lote #2',
    alimento: 'Concentrado Fase 2',
    cantidad: 100,
    unidad: 'kg',
    turno: 'Diario',
    observaciones: 'Sin novedades'
  }
]

export default function Alimentacion() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [consumoAEditar, setConsumoAEditar] = useState(null)
  
  // Estado para el modal de eliminación (misma lógica que Lotes)
  const [consumoAEliminar, setConsumoAEliminar] = useState(null)

  const [consumos, setConsumos] = useState(consumosIniciales)
  const [busqueda, setBusqueda] = useState('')

  // Abrir modal para NUEVO CONSUMO
  const handleNuevoConsumo = () => {
    setConsumoAEditar(null)
    setIsModalOpen(true)
  }

  // Abrir modal para EDITAR CONSUMO
  const handleEditar = (consumo) => {
    setConsumoAEditar(consumo)
    setIsModalOpen(true)
  }

  // Abrir modal para ELIMINAR CONSUMO
  const handleAbrirEliminar = (consumo) => {
    setConsumoAEliminar(consumo)
  }

  // Confirmar eliminación
  const handleConfirmarEliminar = () => {
    if (consumoAEliminar) {
      setConsumos(consumos.filter(item => item.id !== consumoAEliminar.id))
      setConsumoAEliminar(null)
    }
  }

  // GUARDAR (Crea o edita)
  const handleGuardarConsumo = (formData) => {
    if (consumoAEditar) {
      setConsumos(consumos.map(item => {
        if (item.id === consumoAEditar.id) {
          return {
            ...item,
            fecha: formData.fecha,
            lote: formData.lote,
            alimento: formData.alimento,
            cantidad: Number(formData.cantidad) || 0,
            unidad: formData.unidad || 'kg',
            turno: formData.turno,
            observaciones: formData.observaciones
          }
        }
        return item
      }))
    } else {
      const nuevoConsumo = {
        id: Number(formData.idConsumo) || consumos.length + 1,
        fecha: formData.fecha,
        lote: formData.lote,
        alimento: formData.alimento,
        cantidad: Number(formData.cantidad) || 0,
        unidad: formData.unidad || 'kg',
        turno: formData.turno,
        observaciones: formData.observaciones
      }
      setConsumos([nuevoConsumo, ...consumos])
    }
  }

  const consumosFiltrados = consumos.filter(item => 
    item.lote.toLowerCase().includes(busqueda.toLowerCase()) ||
    item.alimento.toLowerCase().includes(busqueda.toLowerCase()) ||
    item.turno.toLowerCase().includes(busqueda.toLowerCase()) ||
    item.id.toString().includes(busqueda)
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        
        {/* ENCABEZADO */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Control de alimentación</h1>
          <p className="text-sm text-gray-400 mt-1">
            Registra y monitorea el consumo de alimento por lote
          </p>
        </div>

        {/* TARJETAS KPI */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-2xl border-l-4 border-emerald-500 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">TOTAL REGISTROS</p>
              <p className="text-3xl font-extrabold text-gray-800 mt-1">{consumos.length}</p>
              <p className="text-xs text-gray-400 mt-1">Consumos cargados</p>
            </div>
            <Utensils className="w-5 h-5 text-gray-300" />
          </div>

          <div className="bg-white p-5 rounded-2xl border-l-4 border-blue-500 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">CANTIDAD TOTAL</p>
              <p className="text-3xl font-extrabold text-gray-800 mt-1">
                {consumos.reduce((acc, curr) => acc + Number(curr.cantidad), 0).toLocaleString()} kg
              </p>
              <p className="text-xs text-gray-400 mt-1">Alimento suministrado</p>
            </div>
            <Calendar className="w-5 h-5 text-gray-300" />
          </div>
        </div>

        {/* BUSCADOR Y REGISTRAR */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-3/4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar consumo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3CA360]/20 text-sm"
            />
          </div>

          <button 
            type="button"
            onClick={handleNuevoConsumo}
            className="w-full sm:w-auto bg-[#10B981] hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-sm flex items-center justify-center gap-2 text-sm transition-all uppercase tracking-wide cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            REGISTRAR CONSUMO
          </button>
        </div>

        {/* TABLA DE CONSUMOS */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 pb-2">
            <h2 className="text-lg font-bold text-gray-800">Histórico de Consumos</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/70 text-gray-500 text-xs font-semibold">
                  <th className="py-3 px-6">ID</th>
                  <th className="py-3 px-6">Fecha</th>
                  <th className="py-3 px-6">Lote</th>
                  <th className="py-3 px-6">Alimento</th>
                  <th className="py-3 px-6">Cantidad</th>
                  <th className="py-3 px-6">Turno</th>
                  <th className="py-3 px-6">Observaciones</th>
                  <th className="py-3 px-6 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                {consumosFiltrados.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-medium">{item.id}</td>
                    <td className="py-4 px-6">{item.fecha}</td>
                    <td className="py-4 px-6 font-semibold text-emerald-600">{item.lote}</td>
                    <td className="py-4 px-6">{item.alimento}</td>
                    <td className="py-4 px-6 font-bold">{item.cantidad} {item.unidad}</td>
                    <td className="py-4 px-6">{item.turno}</td>
                    <td className="py-4 px-6">{item.observaciones || '—'}</td>
                    
                    {/* BOTONES EXACTOS AL MÓDULO DE LOTES */}
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          type="button"
                          onClick={() => handleEditar(item)}
                          title="Editar registro"
                          className="p-1.5 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          type="button"
                          onClick={() => handleAbrirEliminar(item)}
                          title="Eliminar registro"
                          className="p-1.5 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PAGINACIÓN */}
          <div className="p-4 px-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <span>Mostrar:</span>
              <select className="bg-gray-100 rounded-lg px-2 py-1 border-none focus:outline-none font-medium">
                <option>10</option>
                <option>20</option>
              </select>
              <span>registros</span>
            </div>

            <div className="flex items-center gap-4">
              <span>Mostrando 1 - {consumosFiltrados.length} de {consumos.length}</span>
              <div className="flex gap-1">
                <button className="p-1 rounded-md hover:bg-gray-100 text-gray-400">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="p-1 rounded-md hover:bg-gray-100 text-gray-400">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* MODAL EDITAR / REGISTRAR */}
      <ModalRegistroConsumo 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGuardar={handleGuardarConsumo}
        consumoAEditar={consumoAEditar}
      />

      {/* MODAL CONFIRMAR ELIMINACIÓN */}
      <ModalConfirmarEliminar 
        isOpen={!!consumoAEliminar}
        onClose={() => setConsumoAEliminar(null)}
        onConfirmar={handleConfirmarEliminar}
        registroId={consumoAEliminar?.id}
      />
    </MainLayout>
  )
}