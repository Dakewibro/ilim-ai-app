#!/bin/bash
echo "Adding functional pages..."

# PopularBooksPage - Browse books with filters
cat > src/pages/PopularBooksPage.jsx << 'EOF'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import BookCard from '../components/BookCard'
import { TrendingUp, Filter, Search } from 'lucide-react'

const PopularBooksPage = () => {
  const { popularBooks } = useApp()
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
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-2xl gradient-bg">
            <TrendingUp className="text-white" size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4 text-center">Popular Books</h1>
        <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto">
          Discover trending books from the community
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="text-primary-600" size={20} />
          <h2 className="text-lg font-bold">Filters</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input type="text" placeholder="Search by title or author..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
          <div className="flex flex-wrap gap-2">
            {allGenres.map(genre => (
              <button key={genre} onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedGenre === genre ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}>
                {genre}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input type="checkbox" id="availableOnly" checked={showOnlyAvailable} onChange={(e) => setShowOnlyAvailable(e.target.checked)}
            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
          <label htmlFor="availableOnly" className="text-sm font-medium text-gray-700 cursor-pointer">
            Show only books available to read (Beta)
          </label>
        </div>
      </motion.div>

      <div className="flex justify-between items-center">
        <p className="text-gray-600">Showing <span className="font-bold text-gray-900">{filteredBooks.length}</span> books</p>
        {showOnlyAvailable && <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Beta Feature Active</span>}
      </div>

      {filteredBooks.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-xl text-gray-600">No books found matching your criteria.</p>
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
EOF

echo "✓ PopularBooksPage created"

# MyBooksPage - Favorites, Library, Read books
cat > src/pages/MyBooksPage.jsx << 'EOF'
import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import BookCard from '../components/BookCard'
import { Library, Heart, BookCheck } from 'lucide-react'

const MyBooksPage = () => {
  const { myBooks, favoriteBooks, readBooks, popularBooks } = useApp()
  const myBooksList = popularBooks.filter(book => myBooks.includes(book.id))
  const favoriteBooksList = popularBooks.filter(book => favoriteBooks.includes(book.id))
  const readBooksList = popularBooks.filter(book => readBooks.includes(book.id))

  const sections = [
    { title: 'Favorites', icon: Heart, books: favoriteBooksList, color: 'from-red-400 to-pink-500',
      emptyMessage: 'No favorite books yet. Click the heart button on books you love!' },
    { title: 'My Library', icon: Library, books: myBooksList, color: 'from-blue-400 to-cyan-500',
      emptyMessage: 'Your library is empty. Add some books to get started!' },
    { title: 'Read Books', icon: BookCheck, books: readBooksList, color: 'from-green-400 to-emerald-500',
      emptyMessage: 'No books marked as read yet. Start reading!' }
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-2xl gradient-bg">
            <Library className="text-white" size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4">My Books</h1>
        <p className="text-xl text-gray-600">Your personal collection of books</p>
      </motion.div>

      {sections.map((section, sectionIndex) => {
        const Icon = section.icon
        return (
          <motion.div key={section.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.1 }} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${section.color}`}>
                <Icon className="text-white" size={24} />
              </div>
              <h2 className="text-2xl font-bold">
                {section.title}
                <span className="ml-3 text-lg text-gray-500">({section.books.length})</span>
              </h2>
            </div>
            {section.books.length === 0 ? (
              <div className="card p-12 text-center">
                <p className="text-gray-600">{section.emptyMessage}</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {section.books.map((book, index) => (
                  <motion.div key={book.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}>
                    <BookCard book={book} />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

export default MyBooksPage
EOF

echo "✓ MyBooksPage created"

