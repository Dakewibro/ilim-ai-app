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
      whileHover={{ y: -6, scale: 1.015 }}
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
          className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 shadow-softer ${
            isFavorite
              ? 'bg-accent-600 text-white'
              : 'bg-white/85 text-cafeEscuro hover:bg-accent-500 hover:text-white'
          }`}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      )}

      {/* Beta badge for books with files */}
      {book.hasFile && (
        <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-gradient-to-r from-olive-500 to-primary-500 text-white text-xs font-bold rounded-full shadow-softer">
          BETA
        </div>
      )}

      <div className="flex flex-col h-full">
        {/* Book cover */}
        <div className="relative h-64 overflow-hidden rounded-t-[28px]">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Book info */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-gray-100' : 'text-cafeEscuro'} line-clamp-2 mb-1`}>
            {book.title}
          </h3>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/65'} mb-2`}>{book.author}</p>
          
          <div className="flex items-center space-x-1 mb-2">
            <Star size={16} className="text-primary-500 fill-primary-500" />
            <span className="text-sm font-semibold">{book.rating}</span>
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/55'}`}>• {book.pages} pages</span>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {book.genre.slice(0, 2).map((genre, index) => (
              <span
                key={index}
                className={`px-2.5 py-1 ${darkMode ? 'bg-primary-900/40 text-primary-300' : 'bg-primary-100/90 text-primary-800'} text-xs rounded-full`}
              >
                {genre}
              </span>
            ))}
          </div>

          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/68'} line-clamp-2 mb-4 flex-1 leading-relaxed`}>
            {book.description}
          </p>

          {showActions && (
            <div className="flex gap-2 mt-auto">
              {book.hasFile ? (
                <button
                  onClick={handleReadBook}
                  className="btn-primary flex-1 py-2.5"
                >
                  <BookOpen size={16} />
                  Read Now
                </button>
              ) : (
                <button
                  onClick={handleAddToLibrary}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-button px-4 py-2.5 font-medium transition-all duration-200 ${
                    darkMode ? 'bg-gray-800 text-gray-200 hover:bg-gray-700' : 'bg-beige-200/90 text-cafeEscuro hover:bg-beige-300/90'
                  }`}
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
