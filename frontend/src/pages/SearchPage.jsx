
import React, { useState } from 'react'
import { motion } from 'framer-motion'
const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export default function SearchPage({ username, setShowFavorites, setSelectedBook, onLogout }){
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)

  const searchBooks = async ()=> {
    if (!query) return
    setLoading(true)
    try {
      const res = await fetch(`${API}/search?q=${encodeURIComponent(query)}`)
      const data = await res.json()
      setBooks(data)
    } catch(e){ console.error(e); alert('Search failed') }
    setLoading(false)
  }

  const addFavorite = async (e, book)=>{
    e.stopPropagation()
    await fetch(`${API}/favorites/add`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username, book}) })
    alert('Added to favorites')
  }

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white" style={{textShadow:'0 2px 8px rgba(124,58,237,0.28)'}}>📚 <span className="text-glow">Book Finder</span></h1>
          <p className="text-sm text-gray-400">Dark mode — elegant & focused</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-300">Hi, {username}</span>
          <button onClick={onLogout} className="px-3 py-1 rounded-full border border-white/6 text-sm text-gray-200">Logout</button>
          <button onClick={()=> setShowFavorites(true)} className="px-3 py-1 rounded-full bg-glow text-black text-sm">Favorites</button>
        </div>
      </header>

      <div className="flex justify-center mb-6">
        <div className="w-full max-w-2xl flex gap-0 items-center">
          <input value={query} onChange={(e)=> setQuery(e.target.value)} onKeyDown={(e)=> e.key==='Enter' && searchBooks() }
            className="flex-1 small-input bg-transparent border border-white/6 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-glow" placeholder="Search books by title, author, ISBN..." />
          <button onClick={searchBooks} className="ml-3 px-4 py-2 rounded-full bg-gradient-to-r from-glow to-indigo-500">Search</button>
        </div>
      </div>

      {loading ? <p className="text-center text-gray-400">Searching...</p> : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book)=> (
          <motion.div key={book.id} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} whileHover={{ y:-6 }} className="card p-4 rounded-lg shadow-lg" onClick={()=> setSelectedBook(book.id)}>
            <img src={book.thumbnail || 'https://via.placeholder.com/128x190?text=No+Cover'} alt={book.title} className="w-full h-56 object-cover rounded-md mb-3" />
            <h3 className="text-white font-semibold">{book.title}</h3>
            <p className="text-sm text-gray-400">{book.authors?.join(', ')}</p>
            <p className="text-xs text-gray-500">📅 {book.publishedDate}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={(e)=> addFavorite(e, book)} className="px-3 py-1 rounded-full border border-glow text-sm text-white">❤️ Add</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
