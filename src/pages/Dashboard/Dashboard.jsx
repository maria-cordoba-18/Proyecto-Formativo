import React, { useState } from 'react'
import MainLayout from '@/components/layout/MainLayout'
import { AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import ftsena from "../../assets/images/logosena.jpg"


const datosProduccion = [
  { dia: 'Lun', valor: 850 },
  { dia: 'Mar', valor: 920 },
  { dia: 'Mié', valor: 890 },
  { dia: 'Jue', valor: 970 },
  { dia: 'Vie', valor: 910 },
  { dia: 'Sáb', valor: 880 },
  { dia: 'Dom', valor: 840 },
]

const datosAlimento = [
  { dia: 'Lun', valor: 180 },
  { dia: 'Mar', valor: 185 },
  { dia: 'Mié', valor: 182 },
  { dia: 'Jue', valor: 190 },
  { dia: 'Vie', valor: 188 },
  { dia: 'Sáb', valor: 180 },
  { dia: 'Dom', valor: 175 },
]

const datosMortalidad = [
  { dia: 'Lun', valor: 1 },
  { dia: 'Mar', valor: 0 },
  { dia: 'Mié', valor: 2 },
  { dia: 'Jue', valor: 0 },
  { dia: 'Vie', valor: 1 },
  { dia: 'Sáb', valor: 0 },
  { dia: 'Dom', valor: 0 },
]

const carruselVistas = [
  { titulo: 'Producción de huevos', subtitulo: 'Producción Durante la Semana', data: datosProduccion, color: '#10B981', unidad: 'Huevos' },
  { titulo: 'Consumo de alimento', subtitulo: 'Alimento Consumido (Kg) por Día', data: datosAlimento, color: '#F59E0B', unidad: 'Kg' },
  { titulo: 'Mortalidad y Bajas', subtitulo: 'Registro de Aves Bajas esta Semana', data: datosMortalidad, color: '#EF4444', unidad: 'Aves' },
]

export default function Dashboard() {
  const [vistaActual, setVistaActual] = useState(0)

  const anteriorVista = () => {
    setVistaActual((prev) => (prev === 0 ? carruselVistas.length - 1 : prev - 1))
  }

  const siguienteVista = () => {
    setVistaActual((prev) => (prev === carruselVistas.length - 1 ? 0 : prev + 1))
  }

  const vista = carruselVistas[vistaActual]

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Panel de control general</h1>

        {/* TARJETAS KPI */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border-l-4 border-yellow-400 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Gallinas</p>
            <p className="text-3xl font-extrabold text-gray-800 mt-1">1,700</p>
          </div>

          <div className="bg-white p-4 rounded-xl border-l-4 border-blue-500 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Huevos Hoy</p>
            <p className="text-3xl font-extrabold text-gray-800 mt-1">0</p>
          </div>

          <div className="bg-white p-4 rounded-xl border-l-4 border-purple-500 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Stock Alimento</p>
            <p className="text-3xl font-extrabold text-gray-800 mt-1">180 <span className="text-base font-normal">Kg</span></p>
          </div>

          <div className="bg-white p-4 rounded-xl border-l-4 border-red-500 shadow-sm relative overflow-hidden bg-red-50/30">
            <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Alertas Stock (&lt; 15)</p>
            <p className="text-3xl font-extrabold text-red-600 mt-1">3</p>
            <AlertTriangle className="absolute right-3 top-3 w-6 h-6 text-red-400 opacity-60" />
          </div>
        </div>

        {/* CARRUSEL DE GRÁFICAS CON FLECHAS FUNCIONALES */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative">
          
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-800">{vista.titulo}</h2>
            <p className="text-xs text-gray-400">{vista.subtitulo}</p>
          </div>

          <div className="flex items-center justify-between gap-4">
            {/* Botón Flecha Izquierda */}
            <button 
              onClick={anteriorVista}
              className="w-10 h-10 rounded-full bg-[#3CA360] hover:bg-green-700 text-white flex items-center justify-center transition-all shadow-md shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Gráfica */}
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={vista.data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="dia" stroke="#888888" fontSize={12} tickLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} />
                  <Tooltip cursor={{ fill: '#f5f5f5' }} />
                  <Bar dataKey="valor" fill={vista.color} radius={[4, 4, 0, 0]} name={vista.unidad} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Botón Flecha Derecha */}
            <button 
              onClick={siguienteVista}
              className="w-10 h-10 rounded-full bg-[#3CA360] hover:bg-green-700 text-white flex items-center justify-center transition-all shadow-md shrink-0"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Indicadores de Puntos (Dots) abajo */}
          <div className="flex justify-center gap-2 mt-4">
            {carruselVistas.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setVistaActual(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  vistaActual === idx ? 'w-8 bg-[#3CA360]' : 'w-2.5 bg-gray-300'
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </MainLayout>
  )
}