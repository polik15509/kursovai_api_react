import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div className="home-page">
      <h1>Обменивайтесь контактами мгновенно</h1>
      <p>Создайте свою цифровую визитку и делитесь ей за секунду с помощью QR-кода или ссылки.</p>
      <Link to="/cards" className="btn-primary">Начать</Link>
    </div>
  )
}

export default HomePage