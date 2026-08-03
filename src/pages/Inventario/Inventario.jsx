import React, { useState } from 'react'
import MainLayout from '@/components/layout/MainLayout'
import { Plus, Search, AlertTriangle } from 'lucide-react'

export default function Inventario() {
  const [productos, setProductos] = useState([
    { id: 4, nombre: 'Acetaminofen', categoria: 'Medicamento', costo: 40000, ubicacion: 'Bodega', caducidad: '-', min: 10, max: 100, actual: 50 },
    { id: 2, nombre: 'Concentrado', categoria: 'Alimento', costo: 250000, ubicacion: 'Bodega', caducidad: '-', min: 10, max: 100, actual: 100 },
    { id: 1, nombre: 'Maiz', categoria: 'Alimento', costo: 100000, ubicacion: 'Bodega', caducidad: '-', min: 10, max: 100, actual: 80 },
  ])

  const [busqueda, setBusqueda] = useState('')

  // Cálculos dinámicos para las 4 tarjetas
  const totalProductos = productos.length
  const stockBajo = productos.filter(p => p.actual <= p.min).length
  const stockOptimo = productos.filter(p => p.actual > p.min && p.actual <= p.max).length
  const stockExcedido = productos.filter(p => p.actual > p.max).length

  const productosFiltrados = productos.filter(p => 
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.categoria.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        
        {/* ENCABEZADO */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Control de inventario</h1>
          <p className="text-sm text-gray-500 mt-1">
            Administra los productos, stock y categorías del inventario.
          </p>
        </div>

        {/* 4 TARJETAS KPI (GRID DE 4 COLUMNAS) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Tarjeta 1: Total Productos */}
          <div className="bg-white p-5 rounded-2xl shadow-xs border-l-4 border-[#F59E0B] flex flex-col justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              TOTAL PRODUCTOS
            </span>
            <div className="text-3xl font-extrabold text-gray-800 mt-2">
              {totalProductos}
            </div>
          </div>

          {/* Tarjeta 2: Stock Bajo (con fondo rosado claro e ícono de alerta si aplica) */}
          <div className={`p-5 rounded-2xl shadow-xs border-l-4 border-[#EF4444] flex items-center justify-between ${stockBajo > 0 ? 'bg-red-50/50' : 'bg-white'}`}>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-red-500 uppercase tracking-wider">
                STOCK BAJO
              </span>
              <div className="text-3xl font-extrabold text-red-600 mt-2">
                {stockBajo}
              </div>
            </div>
            {stockBajo > 0 && (
              <div className="p-2 bg-red-100 text-red-500 rounded-lg">
                <AlertTriangle className="w-5 h-5" />
              </div>
            )}
          </div>

          {/* Tarjeta 3: Stock Óptimo */}
          <div className="bg-white p-5 rounded-2xl shadow-xs border-l-4 border-[#8B5CF6] flex flex-col justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              STOCK ÓPTIMO
            </span>
            <div className="text-3xl font-extrabold text-gray-800 mt-2">
              {stockOptimo}
            </div>
          </div>

          {/* Tarjeta 4: Stock Excedido */}
          <div className="bg-white p-5 rounded-2xl shadow-xs border-l-4 border-[#3B82F6] flex flex-col justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              STOCK EXCEDIDO
            </span>
            <div className="text-3xl font-extrabold text-gray-800 mt-2">
              {stockExcedido}
            </div>
          </div>

        </div>

        {/* BARRA DE BÚSQUEDA Y BOTÓN */}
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
            REGISTRAR PRODUCTO
          </button>
        </div>

        {/* TABLA DE INVENTARIO */}
        <div className="bg-white rounded-2xl shadow-xs border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-bold text-gray-800 text-sm">Inventario Actual</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold uppercase border-b border-gray-100">
                <tr>
                  <th className="p-4">ID producto</th>
                  <th className="p-4">Nombre</th>
                  <th className="p-4">Categoría</th>
                  <th className="p-4">Costo unitario</th>
                  <th className="p-4">Ubicación</th>
                  <th className="p-4">Fecha caducidad</th>
                  <th className="p-4">Stock mínimo</th>
                  <th className="p-4">Stock máximo</th>
                  <th className="p-4">Stock actual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {productosFiltrados.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    <td className="p-4 font-semibold">{item.id}</td>
                    <td className="p-4 font-bold">{item.nombre}</td>
                    <td className="p-4">{item.categoria}</td>
                    <td className="p-4">${item.costo.toLocaleString()}</td>
                    <td className="p-4">{item.ubicacion}</td>
                    <td className="p-4">{item.caducidad}</td>
                    <td className="p-4">{item.min}</td>
                    <td className="p-4">{item.max}</td>
                    <td className="p-4 font-bold">{item.actual}</td>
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