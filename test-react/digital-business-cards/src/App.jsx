import { Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CardsPage from './pages/CardsPage'
import CreateCardPage from './pages/CreateCardPage'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">CardExchange</div>
        <div className="nav-links">
          <Link to="/">Главная</Link>
          <Link to="/cards">Мои визитки</Link>
          <Link to="/create">Создать</Link>
        </div>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cards" element={<CardsPage />} />
          <Route path="/create" element={<CreateCardPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App