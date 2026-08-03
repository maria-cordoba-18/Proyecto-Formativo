import React, { useState } from 'react'
import MainLayout from '@/components/layout/MainLayout'
import { Plus, User, Sliders } from 'lucide-react'
import ModalCrearPerfil from './ModalCrearPerfil'
import ModalPermisos from './ModalPermisos'

const datosUsuarios = [
  {
    id: 1,
    nombre: 'Administrador Sistema',
    rol: 'Administrador',
    colorBorde: 'border-amber-400',
    colorBadge: 'bg-amber-500 text-white',
    permisos: {
      dashboard: true,
      lotes: true,
      produccion: true,
      alimentacion: true,
      diagnostico: true,
      inventario: true,
      usuarios: true,
      exportar: true
    }
  }
]

const obtenerEstilosPorRol = (rol) => {
  switch (rol) {
    case 'Administrador':
      return { colorBorde: 'border-amber-400', colorBadge: 'bg-amber-500 text-white' }
    case 'Veterinario':
      return { colorBorde: 'border-blue-400', colorBadge: 'bg-blue-500 text-white' }
    case 'Operario':
      return { colorBorde: 'border-emerald-400', colorBadge: 'bg-emerald-500 text-white' }
    default:
      return { colorBorde: 'border-gray-300', colorBadge: 'bg-gray-500 text-white' }
  }
}

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState(datosUsuarios)
  
  // Estados para modales
  const [isModalCrearOpen, setIsModalCrearOpen] = useState(false)
  const [isModalPermisosOpen, setIsModalPermisosOpen] = useState(false)
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null)

  // Crear usuario
  const handleGuardarUsuario = (nuevoData) => {
    const estilos = obtenerEstilosPorRol(nuevoData.rol)
    
    const nuevoUsuario = {
      id: Date.now(),
      nombre: `${nuevoData.nombres} ${nuevoData.apellidos}`.trim(),
      rol: nuevoData.rol,
      permisos: {
        dashboard: true,
        lotes: true,
        produccion: true,
        alimentacion: true,
        diagnostico: true,
        inventario: true,
        usuarios: nuevoData.rol === 'Administrador',
        exportar: nuevoData.rol === 'Administrador'
      },
      ...estilos
    }

    setUsuarios((prev) => [nuevoUsuario, ...prev])
  }

  // Abrir modal de permisos
  const handleAbrirPermisos = (usr) => {
    setUsuarioSeleccionado(usr)
    setIsModalPermisosOpen(true)
  }

  // Guardar cambios de permisos
  const handleGuardarPermisos = (usuarioId, nuevosPermisos) => {
    setUsuarios(prev =>
      prev.map(u => u.id === usuarioId ? { ...u, permisos: nuevosPermisos } : u)
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        
        {/* ENCABEZADO Y BOTÓN ACCIÓN */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Control de Personal</h1>
            <p className="text-sm text-gray-400 mt-1">
              Administra accesos, roles y permisos de la Unidad Avícola.
            </p>
          </div>

          <button 
            type="button"
            onClick={() => setIsModalCrearOpen(true)}
            className="bg-[#10B981] hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-sm flex items-center justify-center gap-2 text-sm transition-all uppercase tracking-wide shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            NUEVO USUARIO
          </button>
        </div>

        {/* GRID DE TARJETAS DE USUARIOS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-4">
          {usuarios.map((usr) => (
            <div 
              key={usr.id} 
              className={`bg-white rounded-2xl p-6 shadow-sm border-l-4 ${usr.colorBorde} border-y border-r border-gray-100 flex flex-col items-center text-center relative hover:shadow-md transition-all`}
            >
              {/* Avatar Icon */}
              <div className="w-16 h-16 rounded-full bg-amber-100/70 flex items-center justify-center mb-4 text-amber-800">
                <User className="w-8 h-8" />
              </div>

              {/* Nombre de usuario */}
              <h3 className="font-bold text-gray-800 text-sm mb-2">{usr.nombre}</h3>

              {/* Badge de Rol */}
              <span className={`text-[11px] font-semibold px-3 py-1 rounded-full ${usr.colorBadge} mb-6 shadow-sm`}>
                {usr.rol}
              </span>

              {/* Botón Ajustes de Permisos */}
              <button 
                type="button"
                onClick={() => handleAbrirPermisos(usr)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors mt-auto cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
                Ajustes de Permisos
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* MODAL 1: CREAR PERFIL */}
      <ModalCrearPerfil 
        isOpen={isModalCrearOpen}
        onClose={() => setIsModalCrearOpen(false)}
        onGuardar={handleGuardarUsuario}
      />

      {/* MODAL 2: AJUSTES DE PERMISOS CON SWITCH */}
      <ModalPermisos
        isOpen={isModalPermisosOpen}
        onClose={() => setIsModalPermisosOpen(false)}
        usuario={usuarioSeleccionado}
        onGuardarPermisos={handleGuardarPermisos}
      />
    </MainLayout>
  )
}