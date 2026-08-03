import axios from 'axios'

// La URL apunta a tu backend (o a un mock local/JSON Server si estás en desarrollo)
export const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})