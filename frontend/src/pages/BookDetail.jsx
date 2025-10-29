
import React, { useEffect, useState } from 'react'
const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export default function BookDetail({ bookId, setSelectedBook, username }){
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    fetch(`${API}/book/${bookId}`).then(r=> r.json()).then((data)=> setBook(data)).finally(()=> setLoading(false))
  }, [bookId])

  const addFavorite = async ()=> {
    if (!username) return alert('Please login')
    await fetch(`${API}/favorites/add`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username, book}) })
    alert('Added to favorites')
  }

  if (loading) return <p className="p-6 text-gray-300">Loading...</p>
  if (!book) return <p className="p-6 text-gray-300">Not found</p>

  return (
    <div className="p-6">
      <button onClick={()=> setSelectedBook(null)} className="mb-4 px-3 py-1 rounded-full bg-transparent border border-white/6">← Back</button>
      <div className="md:flex gap-8 card p-6 rounded-lg">
        <img src={book.thumbnail || 'https://via.placeholder.com/200x300?text=No+Cover'} alt={book.title} className="w-64 h-80 object-cover rounded-lg mr-6" />
        <div>
          <h1 className="text-3xl font-bold mb-2" style={{textShadow:'0 2px 14px rgba(124,58,237,0.28)'}}>{book.title}</h1>
          <p className="text-lg text-gray-200 mb-2">{book.authors?.join(', ')}</p>
          <p className="text-gray-400 mb-4">📅 {book.publishedDate}</p>
          <p className="text-gray-300">{book.description || 'No description available.'}</p>
          <div className="mt-6">
            <button onClick={addFavorite} className="px-4 py-2 rounded-full bg-gradient-to-r from-glow to-indigo-500">❤️ Add to Favorites</button>
          </div>
        </div>
      </div>
    </div>
  )
}
