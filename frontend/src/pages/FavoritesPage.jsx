
import React, { useEffect, useState } from 'react'
const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export default function FavoritesPage({ username, setShowFavorites, setSelectedBook, onLogout }){
  const [favorites, setFavorites] = useState([])

  const fetchFavorites = async ()=> {
    try {
      const res = await fetch(`${API}/favorites/${username}`)
      const data = await res.json()
      setFavorites(data)
    } catch(e){ console.error(e) }
  }

  useEffect(()=>{ fetchFavorites() }, [])

  const removeFavorite = async (e, book)=> {
    e.stopPropagation()
    await fetch(`${API}/favorites/remove`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username, book}) })
    setFavorites(favorites.filter(b=> b.id !== book.id))
  }

  return (
    <div className="min-h-screen p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <button onClick={()=> setShowFavorites(false)} className="px-3 py-1 rounded-full bg-transparent border border-white/6">← Back</button>
          <h1 className="text-2xl font-bold">Your Favorites</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-300">Hi, {username}</span>
          <button onClick={onLogout} className="px-3 py-1 rounded-full border border-white/6">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {favorites.map(book => (
          <div key={book.id} className="card p-4 rounded-lg cursor-pointer" onClick={()=> setSelectedBook(book.id)}>
            <img src={book.thumbnail || 'https://via.placeholder.com/128x190?text=No+Cover'} alt={book.title} className="w-full h-56 object-cover rounded-md mb-3" />
            <h3 className="text-white font-semibold">{book.title}</h3>
            <p className="text-sm text-gray-400">{book.authors?.join(', ')}</p>
            <button onClick={(e)=> removeFavorite(e, book)} className="mt-3 px-3 py-1 rounded-full bg-red-600 text-white">❌ Remove</button>
          </div>
        ))}
      </div>
    </div>
  )
}
