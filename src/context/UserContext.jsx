import { createContext } from 'react'
import { useFetch } from '../hooks/useFetch'

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const { data, loading, error } = useFetch('https://dummyjson.com/users')

  return (
    <UserContext.Provider
      value={{
        users: data,
        loading,
        error
      }}
    >
      {children}
    </UserContext.Provider>
  )
}
