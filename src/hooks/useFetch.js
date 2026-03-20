import { useEffect, useState } from 'react'

export function useFetch(url) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let canceled = false

    async function getData() {
      try {
        setLoading(true)
        setError('')

        const res = await fetch(url)
        if (!res.ok) {
          throw new Error('Ошибка запроса')
        }

        const json = await res.json()
        if (!canceled) {
          setData(json.users || [])
        }
      } catch (e) {
        if (!canceled) {
          setError(e.message || 'Что-то пошло не так')
        }
      } finally {
        if (!canceled) {
          setLoading(false)
        }
      }
    }

    getData()

    return () => {
      canceled = true
    }
  }, [url])

  return { data, loading, error }
}
