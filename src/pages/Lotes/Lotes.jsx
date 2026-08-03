import React, { useState } from 'react'
import MainLayout from '@/components/layout/MainLayout'
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Settings, Bird } from 'lucide-react'
import ModalRegistroLote from './ModalRegistroLotes'
import ModalConfirmarEliminar from './ModalConfirmarEliminar'

const datosIniciales = [
  { id: 3, raza: 'Isa-Brown', cantidad: 600, fecha: '25/07/2026', origen: 'San Agustín', estado: 'Pensionado', observaciones: '' },
  { id: 2, raza: 'Isa-Brown', cantidad: 500, fecha: '25/07/2026', origen: 'Neiva', estado: 'Activo', observaciones: '' },
  { id: 1, raza: 'Isa-Brown', cantidad: 600, fecha: '25/07/2026', origen: 'Pitalito', estado: 'Activo', observaciones: '' },
]

export default function Lotes() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loteAEditar, setLoteAEditar] = useState(null)
  
  // Estado para el modal de eliminación
  const [loteAEliminar, setLoteAEliminar] = useState(null)

  const [lotes, setLotes] = useState(datosIniciales)
  const [busqueda, setBusqueda] = useState('')

  // Abrir modal para NUEVO LOTE
  const handleNuevoLote = () => {
    setLoteAEditar(null)
    setIsModalOpen(true)
  }

  // Abrir modal para EDITAR LOTE
  const handleEditar = (lote) => {
    setLoteAEditar(lote)
    setIsModalOpen(true)
  }

  // Abrir modal para ELIMINAR LOTE
  const handleAbrirEliminar = (lote) => {
    setLoteAEliminar(lote)
  }

  // Confirmar eliminación
  const handleConfirmarEliminar = () => {
    if (loteAEliminar) {
      setLotes(lotes.filter(lote => lote.id !== loteAEliminar.id))
      setLoteAEliminar(null)
    }
  }

  // GUARDAR (Crea o edita)
  const handleGuardarLote = (formData) => {
    if (loteAEditar) {
      setLotes(lotes.map(item => {
        if (item.id === loteAEditar.id) {
          return {
            ...item,
            raza: formData.raza || 'Isa-Brown',
            cantidad: Number(formData.cantidadGallinas) || 0,
            fecha: formData.fechaIngreso,
            origen: formData.granjaOrigen,
            estado: formData.estadoLote,
            observaciones: formData.observaciones
          }
        }
        return item
      }))
    } else {
      const nuevoLote = {
        id: Number(formData.idLote) || lotes.length + 1,
        raza: formData.raza || 'Isa-Brown',
        cantidad: Number(formData.cantidadGallinas) || 0,
        fecha: formData.fechaIngreso,
        origen: formData.granjaOrigen || 'Local',
        estado: formData.estadoLote,
        observaciones: formData.observaciones
      }
      setLotes([nuevoLote, ...lotes])
    }
  }

  const lotesFiltrados = lotes.filter(lote => 
    lote.raza.toLowerCase().includes(busqueda.toLowerCase()) ||
    lote.origen.toLowerCase().includes(busqueda.toLowerCase()) ||
    lote.estado.toLowerCase().includes(busqueda.toLowerCase()) ||
    lote.id.toString().includes(busqueda)
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        
        {/* ENCABEZADO */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Control de lotes</h1>
          <p className="text-sm text-gray-400 mt-1">
            Administra los lotes de gallinas, controle su estado y su procedencia
          </p>
        </div>

        {/* TARJETAS KPI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl border-l-4 border-amber-400 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">TOTAL LOTES</p>
              <p className="text-3xl font-extrabold text-gray-800 mt-1">{lotes.length}</p>
              <p className="text-xs text-gray-400 mt-1">Lotes registrados</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border-l-4 border-blue-500 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">EN PROCESO</p>
              <p className="text-3xl font-extrabold text-gray-800 mt-1">
                {lotes.filter(l => l.estado === 'Activo').length}
              </p>
              <p className="text-xs text-gray-400 mt-1">Lotes productivos activos</p>
            </div>
            <Settings className="w-5 h-5 text-gray-300" />
          </div>

          <div className="bg-white p-5 rounded-2xl border-l-4 border-purple-500 shadow-sm flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">CANTIDAD TOTAL</p>
              <p className="text-3xl font-extrabold text-gray-800 mt-1">
                {lotes.reduce((acc, curr) => acc + Number(curr.cantidad), 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-400 mt-1">Aves activas actualmente</p>
            </div>
            <Bird className="w-5 h-5 text-gray-300" />
          </div>
        </div>

        {/* BUSCADOR Y REGISTRAR */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-3/4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar lote..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3CA360]/20 text-sm"
            />
          </div>

          <button 
            type="button"
            onClick={handleNuevoLote}
            className="w-full sm:w-auto bg-[#10B981] hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-sm flex items-center justify-center gap-2 text-sm transition-all uppercase tracking-wide cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            REGISTRAR LOTE
          </button>
        </div>

        {/* TABLA DE LOTES */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 pb-2">
            <h2 className="text-lg font-bold text-gray-800">Lotes Registrados</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/70 text-gray-500 text-xs font-semibold">
                  <th className="py-3 px-6">ID Lote</th>
                  <th className="py-3 px-6">Raza</th>
                  <th className="py-3 px-6">Cantidad</th>
                  <th className="py-3 px-6">Fecha Incorporación</th>
                  <th className="py-3 px-6">Granja Origen</th>
                  <th className="py-3 px-6">Estado</th>
                  <th className="py-3 px-6">Observaciones</th>
                  <th className="py-3 px-6 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                {lotesFiltrados.map((lote) => (
                  <tr key={lote.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-medium">{lote.id}</td>
                    <td className="py-4 px-6">{lote.raza}</td>
                    <td className="py-4 px-6">{lote.cantidad}</td>
                    <td className="py-4 px-6">{lote.fecha}</td>
                    <td className="py-4 px-6">{lote.origen}</td>
                    <td className="py-4 px-6">{lote.estado}</td>
                    <td className="py-4 px-6">{lote.observaciones || '—'}</td>
                    
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          type="button"
                          onClick={() => handleEditar(lote)}
                          title="Editar lote"
                          className="p-1.5 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          type="button"
                          onClick={() => handleAbrirEliminar(lote)}
                          title="Eliminar lote"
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
              <span>Mostrando 1 - {lotesFiltrados.length} de {lotes.length}</span>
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
      <ModalRegistroLote 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGuardar={handleGuardarLote}
        loteAEditar={loteAEditar}
      />

      {/* MODAL CONFIRMAR ELIMINACIÓN */}
      <ModalConfirmarEliminar 
        isOpen={!!loteAEliminar}
        onClose={() => setLoteAEliminar(null)}
        onConfirmar={handleConfirmarEliminar}
        loteId={loteAEliminar?.id}
      />
    </MainLayout>
  )
}