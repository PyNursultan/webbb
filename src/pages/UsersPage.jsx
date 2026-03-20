import { useContext, useMemo, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { useDebounce } from '../hooks/useDebounce'
import UserCard from '../components/UserCard/UserCard'
import './UsersPage.css'

function UsersPage() {
  const { users, loading, error } = useContext(UserContext)
  const [search, setSearch] = useState('')

  const debouncedSearch = useDebounce(search, 500)

  const filteredUsers = useMemo(() => {
    const value = debouncedSearch.trim().toLowerCase()

    if (!value) return users

    return users.filter(user => {
      const first = user.firstName.toLowerCase()
      const last = user.lastName.toLowerCase()

      return first.includes(value) || last.includes(value)
    })
  }, [users, debouncedSearch])

  return (
    <main className="users-page">
      <div className="users-page__container">
        <h1 className="users-page__title">Список пользователей</h1>

        <input
          className="users-page__search"
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск по имени или фамилии"
        />

        {loading && <p className="users-page__state">Loading...</p>}

        {!loading && error && <p className="users-page__state users-page__state_error">Error: {error}</p>}

        {!loading && !error && filteredUsers.length === 0 && (
          <p className="users-page__state">Ничего не найдено</p>
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <section className="users-page__list">
            {filteredUsers.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </section>
        )}
      </div>
    </main>
  )
}

export default UsersPage
