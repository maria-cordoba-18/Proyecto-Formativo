import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { 
  Home, Layers, Egg, Utensils, Stethoscope, 
  Boxes, Users, Download, LogOut, ChevronDown, User, Shield 
} from 'lucide-react'
import ftsena from "../../assets/images/logosena.jpg"

export default function MainLayout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()

  // Estado para controlar si el desplegable de perfil está abierto
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef(null)

  // Datos del usuario actual logueado
  const usuarioActual = {
    nombre: 'Admin',
    rol: 'Administrador',
  }

  const menuItems = [
    { name: 'Inicio', path: '/dashboard', icon: Home },
    { name: 'Lotes', path: '/lotes', icon: Layers },
    { name: 'Producción', path: '/produccion', icon: Egg },
    { name: 'Alimentación', path: '/alimentacion', icon: Utensils },
    { name: 'Diagnóstico', path: '/diagnostico', icon: Stethoscope },
    { name: 'Inventario', path: '/inventario', icon: Boxes },
    { name: 'Gestión de usuarios', path: '/usuarios', icon: Users },
    { name: 'Exportar Datos', path: '/exportar', icon: Download },
  ]

  // Detectar la vista actual según la ruta
  const currentItem = menuItems.find(item => item.path === location.pathname) || menuItems[0]
  const HeaderIcon = currentItem.icon

  // Cerrar la ventanita si se hace clic fuera de ella
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="flex h-screen w-full bg-[#EBF1ED] overflow-hidden font-sans">
      
      {/* SIDEBAR LATERAL */}
      <aside className="w-64 bg-[#2D8A4E] text-white flex flex-col justify-between p-4 shadow-lg shrink-0">
        <div>
          {/* LOGO Y TÍTULO DE LA UNIDAD */}
          <div className="flex flex-col items-center py-4 border-b border-green-600/50 mb-4 text-center">
            <img 
              src={ftsena} 
              alt="Logo SENA" 
              className="h-20 w-auto object-contain rounded-xl"
            />
            <span className="text-xs font-semibold tracking-wider block">
              Unidad Avícola Yamboró
            </span>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-[#3CA360] text-white shadow-sm' 
                      : 'text-green-100 hover:bg-green-700/50'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        <button
          onClick={() => navigate('/login')}
          className="flex items-center justify-center gap-2 bg-[#3CA360] hover:bg-green-700 text-white py-2.5 px-4 rounded-xl text-sm font-medium transition-all shadow-sm cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Cerrar sesión</span>
        </button>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        
        {/* HEADER */}
        <header className="bg-[#2D8A4E] text-white px-6 py-3 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-2">
            <HeaderIcon className="w-5 h-5 text-green-100" />
            <span className="font-medium text-sm">
              {currentItem.name}
            </span>
          </div>

          {/* MENÚ DE PERFIL DESPLEGABLE */}
          <div className="relative" ref={profileRef}>
            {/* BOTÓN CON ESTILO DE TU IMAGEN */}
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 bg-green-700/60 hover:bg-green-700/80 px-3 py-1.5 rounded-full transition-all cursor-pointer focus:outline-none"
            >
              <div className="w-7 h-7 rounded-full bg-white text-[#2D8A4E] flex items-center justify-center font-bold text-xs shrink-0">
                {usuarioActual.nombre.charAt(0)}
              </div>
              <span className="text-xs font-medium">{usuarioActual.rol}</span>
              <ChevronDown className={`w-4 h-4 text-green-200 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* VENTANITA (MODAL / DROPDOWN) DE INFORMACIÓN */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 text-gray-800 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-[#2D8A4E] text-white flex items-center justify-center font-bold text-sm">
                    {usuarioActual.nombre.charAt(0)}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-bold text-sm text-gray-800 truncate">{usuarioActual.nombre}</p>
                    <p className="text-[11px] text-gray-400 truncate">{usuarioActual.email}</p>
                  </div>
                </div>

                <div className="pt-3 space-y-2">
                  <div className="flex items-center justify-between text-xs bg-green-50 p-2.5 rounded-xl text-[#2D8A4E]">
                    <span className="font-medium flex items-center gap-1.5">
                      <Shield className="w-4 h-4" /> Rol actual:
                    </span>
                    <span className="font-bold bg-white px-2 py-0.5 rounded-md shadow-xs">
                      {usuarioActual.rol}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setIsProfileOpen(false)
                      navigate('/login')
                    }}
                    className="w-full flex items-center justify-center gap-2 text-xs text-red-500 hover:bg-red-50 font-semibold py-2 rounded-xl transition-colors mt-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Cerrar sesión
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="p-8 flex-1">
          {children}
        </main>
      </div>

    </div>
  )
}