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

