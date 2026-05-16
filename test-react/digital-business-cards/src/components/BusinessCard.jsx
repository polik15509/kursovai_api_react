function BusinessCard({ card, onDelete }) {
  return (
    <div className="business-card">
      <div className="card-avatar">
        {card.firstName[0]}{card.lastName[0]}
      </div>
      <h3 className="card-name">{card.firstName} {card.lastName}</h3>
      <p className="card-position">{card.position}</p>
      <p className="card-company">{card.company}</p>
      
      <div className="card-contacts">
        <p>✉️ {card.email}</p>
        <p>📱 {card.phone}</p>
      </div>

      <div className="card-actions">
        <button className="btn-share">Поделиться</button>
        <button 
          className="btn-delete" 
          onClick={() => onDelete(card.id)}
        >
          Удалить
        </button>
      </div>
    </div>
  )
}

export default BusinessCard