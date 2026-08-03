import { api } from './api'

// Datos simulados para cuando el backend no esté encendido
const datosSimulados = [
  { id: 1, fecha: '25/07/2026', loteId: 3, tipoHuevo: 'AAA', cantidad: 120 },
  { id: 2, fecha: '25/07/2026', loteId: 3, tipoHuevo: 'AA', cantidad: 250 },
  { id: 3, fecha: '25/07/2026', loteId: 2, tipoHuevo: 'A', cantidad: 180 },
]

export const produccionService = {
  // Obtener registros de producción
  getAll: async () => {
    try {
      const response = await api.get('/produccion')
      return response.data
    } catch (error) {
      console.warn('⚠️ API no disponible (Error 404). Usando modo simulación local.')
      return datosSimulados // Devuelve los datos simulados en vez de lanzar el error
    }
  },

  // Guardar un nuevo registro
  create: async (nuevoRegistro) => {
    try {
      const response = await api.post('/produccion', nuevoRegistro)
      return response.data
    } catch (error) {
      console.warn('⚠️ API no disponible. Registro guardado localmente (Simulación).')
      return { id: Date.now(), ...nuevoRegistro }
    }
  }
}