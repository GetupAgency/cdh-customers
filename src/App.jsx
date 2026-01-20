import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import clientsData from './data/clients.json'
import './App.css'

const PASSWORD = 'cdh2026'
const STORAGE_KEY = 'cdh_authenticated'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    if (stored === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem(STORAGE_KEY, 'true')
      setError('')
    } else {
      setError('Mot de passe incorrect')
      setPassword('')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h1>Café de l'Homme</h1>
          <p className="login-subtitle">Dashboard Analyse Clients</p>
          <form onSubmit={handleSubmit}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              autoFocus
            />
            <button type="submit">Accéder</button>
          </form>
          {error && <p className="login-error">{error}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Café de l'Homme</h1>
        <p className="subtitle">Analyse clientèle 2025</p>
      </header>
      <Dashboard data={clientsData} />
    </div>
  )
}

export default App
