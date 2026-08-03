import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Dashboard from './pages/Dashboard/Dashboard'
import Lotes from './pages/Lotes/Lotes'
import Produccion from './pages/Produccion/Produccion'
import Alimentacion from './pages/Alimentacion/Alimentacion'
import Diagnostico from './pages/Diagnostico/Diagnostico'
import Inventario from './pages/Inventario/Inventario'
import Usuarios from './pages/Usuarios/Usuarios'
import ExportarDatos from './pages/ExportarDatos/ExportarDatos' 

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/lotes" element={<Lotes />} />
      <Route path="/produccion" element={<Produccion />} />
      <Route path="/alimentacion" element={<Alimentacion />} />
      <Route path="/diagnostico" element={<Diagnostico />} />
      <Route path="/inventario" element={<Inventario />} />
      <Route path="/usuarios" element={<Usuarios />} />
      <Route path="/exportar" element={<ExportarDatos />} /> 
      
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App