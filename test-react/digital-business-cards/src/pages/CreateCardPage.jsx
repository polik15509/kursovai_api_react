import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cardsAPI } from '../services/api'

function CreateCardPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    position: '',
    email: '',
    phone: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await cardsAPI.create(formData)
      alert('Карточка создана!')
      navigate('/cards')
    } catch (err) {
      alert('Ошибка создания карточки')
      console.error(err)
    }
  }

  return (
    <div className="create-card-page">
      <h2>Создать новую визитку</h2>
      <form onSubmit={handleSubmit} className="card-form">
        <input
          type="text"
          name="firstName"
          placeholder="Имя"
          required
          value={formData.firstName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Фамилия"
          required
          value={formData.lastName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="company"
          placeholder="Компания"
          required
          value={formData.company}
          onChange={handleChange}
        />
        <input
          type="text"
          name="position"
          placeholder="Должность"
          required
          value={formData.position}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Телефон"
          required
          value={formData.phone}
          onChange={handleChange}
        />
        <button type="submit" className="btn-primary">Создать</button>
      </form>
    </div>
  )
}

export default CreateCardPage