import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Star, BookOpen, Eye } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const BookCard = ({ book, showActions = true }) => {
  const { favoriteBooks, toggleFavorite, addToMyBooks, darkMode } = useApp()
  const navigate = useNavigate()
  const isFavorite = favoriteBooks.includes(book.id)

  const handleAddToLibrary = (e) => {
    e.stopPropagation()
    addToMyBooks(book.id)
  }

  const handleReadBook = (e) => {
    e.stopPropagation()
    if (book.hasFile) {
      navigate(`/reader/${book.id}`)
    }
  }

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="card relative group cursor-pointer"
      onClick={() => navigate(`/popular`)}
    >
      {/* Favorite button */}
      {showActions && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(book.id)
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
            isFavorite 
              ? 'bg-red-500 text-white' 
              : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      )}

      {/* Beta badge for books with files */}
      {book.hasFile && (
        <div className="absolute top-3 left-3 z-10 px-2 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold rounded-full">
          BETA
        </div>
      )}

      <div className="flex flex-col h-full">
        {/* Book cover */}
        <div className="relative h-64 overflow-hidden rounded-t-xl">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Book info */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className={`text-lg font-bold ${darkMode ? 'text-gray-100' : 'text-gray-900'} line-clamp-2 mb-1`}>
            {book.title}
          </h3>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>{book.author}</p>
          
          {/* Rating */}
          <div className="flex items-center space-x-1 mb-2">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-semibold">{book.rating}</span>
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>• {book.pages} pages</span>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-1 mb-3">
            {book.genre.slice(0, 2).map((genre, index) => (
              <span
                key={index}
                className={`px-2 py-1 ${darkMode ? 'bg-primary-900/40 text-primary-400' : 'bg-primary-100 text-primary-700'} text-xs rounded-full`}
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} line-clamp-2 mb-4 flex-1`}>
            {book.description}
          </p>

          {/* Action buttons */}
          {showActions && (
            <div className="flex gap-2 mt-auto">
              {book.hasFile ? (
                <button
                  onClick={handleReadBook}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-medium hover:from-primary-600 hover:to-accent-600 transition-all duration-200"
                >
                  <BookOpen size={16} />
                  Read Now
                </button>
              ) : (
                <button
                  onClick={handleAddToLibrary}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 ${darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'} rounded-lg font-medium transition-all duration-200`}
                >
                  <Eye size={16} />
                  View Details
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default BookCard
