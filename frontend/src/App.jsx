
import React, { useState, useEffect } from 'react'
import SearchPage from './pages/SearchPage'
import FavoritesPage from './pages/FavoritesPage'
import BookDetail from './pages/BookDetail'

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export default function App(){
  const [username, setUsername] = useState(localStorage.getItem('bf_username') || '')
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('bf_username'))
  const [selectedBook, setSelectedBook] = useState(null)
  const [showFavorites, setShowFavorites] = useState(false)

  useEffect(()=>{
    if (isLoggedIn && username) localStorage.setItem('bf_username', username)
  }, [isLoggedIn, username])

  const handleLogin = async () => {
    if (!username) return alert('Enter username')
    const res = await fetch(`${API}/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username}) })
    if (res.ok) { setIsLoggedIn(true); localStorage.setItem('bf_username', username) }
    else alert('Login failed')
  }

  const handleLogout = ()=> {
    setIsLoggedIn(false); setUsername(''); localStorage.removeItem('bf_username')
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-full max-w-sm p-6 card glow">
          <h1 className="text-2xl font-bold text-white mb-4" style={{textShadow:'0 2px 12px rgba(124,58,237,0.32)'}}>📚 Book Finder</h1>
          <p className="text-sm text-gray-400 mb-4">Login with a username to keep your favorites.</p>
          <input className="w-full small-input mb-3 bg-transparent border border-white/6 text-white" placeholder="Username" value={username} onChange={(e)=> setUsername(e.target.value)} />
          <div className="flex gap-2">
            <button onClick={handleLogin} className="flex-1 py-2 rounded-full bg-gradient-to-r from-glow to-indigo-500 hover:from-indigo-500">Login</button>
          </div>
        </div>
      </div>
    )
  }

  if (selectedBook) return <BookDetail bookId={selectedBook} setSelectedBook={setSelectedBook} username={username} />
  if (showFavorites) return <FavoritesPage username={username} setShowFavorites={setShowFavorites} setSelectedBook={setSelectedBook} onLogout={handleLogout} />

  return <SearchPage username={username} setShowFavorites={setShowFavorites} setSelectedBook={setSelectedBook} onLogout={handleLogout} />
}
