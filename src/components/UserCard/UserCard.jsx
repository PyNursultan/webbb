import './UserCard.css'

function UserCard({ user }) {
  return (
    <article className="user-card">
      <div className="user-card__image-wrap">
        <img className="user-card__image" src={user.image} alt={user.firstName} />
      </div>

      <div className="user-card__info">
        <h3 className="user-card__name">
          {user.firstName} {user.lastName}
        </h3>

        <p className="user-card__field">
          <span className="user-card__label">Age:</span> {user.age}
        </p>

        <p className="user-card__field">
          <span className="user-card__label">Email:</span> {user.email}
        </p>
      </div>
    </article>
  )
}

export default UserCard
