import { useState, useEffect, useCallback } from 'react'

export function useFetch(serviceFunction) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await serviceFunction()
      setData(response.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error en el servidor')
    } finally {
      setLoading(false)
    }
  }, [serviceFunction])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}