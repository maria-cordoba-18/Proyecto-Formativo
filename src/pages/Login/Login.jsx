import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, KeyRound } from 'lucide-react'
import { Button } from '@heroui/react'
import fondoImg from '../../assets/images/fondo-avicola.jpg'
import ftsena from "../../assets/images/logosena.jpg"

export default function Login() {
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    console.log({ usuario, contrasena })
    navigate('/dashboard')
  }

  const handleVisitante = () => {
    navigate('/dashboard')
  }

  return (
    <div 
      className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${fondoImg})` }}
    >
      {/* Capa oscura (Overlay) sobre la imagen de fondo */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      {/* Tarjeta Glassmorphism Central */}
      <div className="relative z-10 w-full max-w-md p-8 sm:p-10 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl flex flex-col items-center text-white">
        
        {/* Logo del SENA (Sin filtros oscurecedores) */}
        <div className="mb-4 flex justify-center">
          <img 
            src={ftsena} 
            alt="Logo SENA" 
            className="h-20 w-auto object-contain rounded-xl"
          />
        </div>

        {/* Títulos */}
        <h1 className="text-2xl font-semibold text-center tracking-wide">
          Unidad Avícola Yamboró
        </h1>
        <p className="text-sm text-gray-300 text-center mt-1 mb-8">
          Bienvenido a la unidad avícola Yamboró
        </p>

        {/* Formulario */}
        <form onSubmit={handleLogin} className="w-full space-y-6">
          
          {/* Campo Usuario */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-200 block">
              Usuario
            </label>
            <div className="relative flex items-center">
              <User className="absolute left-1 text-gray-300 w-5 h-5 pointer-events-none" />
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ingresa tu usuario"
                className="w-full pl-8 pr-3 py-2 bg-transparent border-b border-gray-400/60 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
          </div>

          {/* Campo Contraseña */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-200 block">
              Contraseña
            </label>
            <div className="relative flex items-center">
              <KeyRound className="absolute left-1 text-gray-300 w-5 h-5 pointer-events-none" />
              <input
                type="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="Ingresa tu contraseña"
                className="w-full pl-8 pr-3 py-2 bg-transparent border-b border-gray-400/60 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="pt-4 flex flex-col gap-3">
            <Button 
              type="submit" 
              className="w-full bg-green-700 hover:bg-green-800 text-white font-medium py-3 rounded-full transition-all shadow-lg hover:shadow-green-900/40"
            >
              Iniciar sesión
            </Button>

            <Button 
              type="button" 
              variant="flat"
              onClick={handleVisitante}
              className="w-full bg-green-800/80 hover:bg-green-900/90 text-white font-medium py-3 rounded-full transition-all backdrop-blur-sm"
            >
              Entrar como visitante
            </Button>
          </div>

        </form>
      </div>
    </div>
  )
}