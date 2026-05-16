import { useState, useEffect } from 'react'
import BusinessCard from '../components/BusinessCard'
import { cardsAPI } from '../services/api'

function CardsPage() {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Загружаем карточки при монтировании компонента
  useEffect(() => {
    loadCards()
  }, [])

  const loadCards = async () => {
    try {
      setLoading(true)
      const response = await cardsAPI.getAll()
      setCards(response.data)
      setError(null)
    } catch (err) {
      setError('Ошибка загрузки карточек')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Удалить карточку?')) {
      try {
        await cardsAPI.delete(id)
        setCards(cards.filter(card => card.id !== id))
      } catch (err) {
        alert('Ошибка удаления')
      }
    }
  }

  if (loading) return <div className="loading">Загрузка...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="cards-page">
      <div className="cards-header">
        <h2>Мои визитки ({cards.length})</h2>
        <button className="btn-primary">+ Создать новую</button>
      </div>
      
      {cards.length === 0 ? (
        <p>Нет карточек. Создайте первую!</p>
      ) : (
        <div className="cards-grid">
          {cards.map(card => (
            <BusinessCard 
              key={card.id} 
              card={card}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CardsPage