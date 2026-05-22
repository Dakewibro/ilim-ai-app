import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import BookCard from '../components/BookCard'
import { TrendingUp, Filter, Search } from 'lucide-react'

const PopularBooksPage = () => {
  const { popularBooks, darkMode } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false)

  const allGenres = ['All', ...new Set(popularBooks.flatMap(book => book.genre))]
  const filteredBooks = popularBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === 'All' || book.genre.includes(selectedGenre)
    const matchesAvailable = !showOnlyAvailable || book.hasFile
    return matchesSearch && matchesGenre && matchesAvailable
  })

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="page-shell text-center">
        <div className="flex justify-center mb-4">
          <div className="icon-well gradient-bg text-white">
            <TrendingUp className="text-white" size={32} />
          </div>
        </div>
        <h1 className="mb-4 text-center text-3xl font-semibold sm:text-4xl">Popular Books</h1>
        <p className={`mx-auto max-w-2xl text-center text-base ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/70'} sm:text-xl`}>
          Discover trending books from the community
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-5 space-y-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="text-primary-600" size={20} />
          <h2 className="text-lg font-bold">Filters</h2>
        </div>
        <div className="relative">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} size={20} />
          <input type="text" placeholder="Search by title or author..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full pl-10 pr-4 py-3" />
        </div>
        <div>
          <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Genre</label>
          <div className="flex flex-wrap gap-2">
            {allGenres.map(genre => (
              <button key={genre} onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedGenre === genre ? 'bg-gradient-to-r from-primary-700 to-accent-700 text-white shadow-soft' : darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-white/78 text-cafeEscuro hover:bg-white'
                }`}>
                {genre}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input type="checkbox" id="availableOnly" checked={showOnlyAvailable} onChange={(e) => setShowOnlyAvailable(e.target.checked)}
            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
          <label htmlFor="availableOnly" className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} cursor-pointer`}>
            Show only books available to read (Beta)
          </label>
        </div>
      </motion.div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Showing <span className={`font-bold ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>{filteredBooks.length}</span> books</p>
        {showOnlyAvailable && <span className={`px-3 py-1 ${darkMode ? 'bg-green-900/40 text-green-400' : 'bg-olive-100 text-olive-800'} rounded-full text-sm font-medium`}>Beta Feature Active</span>}
      </div>

      {filteredBooks.length === 0 ? (
        <div className="card p-12 text-center">
          <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>No books found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book, index) => (
            <motion.div key={book.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }}>
              <BookCard book={book} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PopularBooksPage
