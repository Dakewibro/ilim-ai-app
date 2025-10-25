#!/bin/bash

echo "Creating all missing files for Ilim Platform..."

# Create Layout component
cat > "src/components/Layout.jsx" << 'EOF'
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, BookOpen, Star, TrendingUp, User, MessageSquare, FileText, Library, Menu, X, Search, Bell, Settings } from 'lucide-react'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/interests', label: 'My Interests', icon: Star },
    { path: '/recommendations', label: 'Recommendations', icon: BookOpen },
    { path: '/popular', label: 'Popular Books', icon: TrendingUp },
    { path: '/my-books', label: 'My Books', icon: Library },
    { path: '/forum', label: 'Discussion Forum', icon: MessageSquare },
    { path: '/reviews', label: 'Expert Reviews', icon: FileText },
    { path: '/profile', label: 'Profile', icon: User },
  ]
  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-gray-100 lg:hidden">
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                  <BookOpen className="text-white" size={24} />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">Ilim</span>
              </Link>
            </div>
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input type="text" placeholder="Search books, authors, topics..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                <Bell size={22} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100"><Settings size={22} /></button>
              <Link to="/profile"><img src="https://i.pravatar.cc/150?img=12" alt="Profile" className="w-10 h-10 rounded-full ring-2 ring-primary-500 hover:ring-4 transition-all" /></Link>
            </div>
          </div>
        </div>
      </header>
      <div className="flex max-w-7xl mx-auto">
        <aside className="hidden lg:block sticky top-16 h-[calc(100vh-4rem)] w-64 bg-white overflow-y-auto">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => { const Icon = item.icon; return (
              <Link key={item.path} to={item.path} className={\`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 \${isActive(item.path) ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg' : 'hover:bg-gray-100 text-gray-700'}\`}>
                <Icon size={20} /><span className="font-medium">{item.label}</span>
              </Link>
            )})}
          </nav>
        </aside>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside initial={{ x: -300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="fixed lg:hidden top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg z-30 overflow-y-auto">
              <nav className="p-4 space-y-2">
                {navItems.map((item) => { const Icon = item.icon; return (
                  <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)} className={\`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 \${isActive(item.path) ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg' : 'hover:bg-gray-100 text-gray-700'}\`}>
                    <Icon size={20} /><span className="font-medium">{item.label}</span>
                  </Link>
                )})}
              </nav>
            </motion.aside>
          )}
        </AnimatePresence>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-4rem)]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>{children}</motion.div>
        </main>
      </div>
      {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />}
    </div>
  )
}
export default Layout
EOF

echo "✓ Layout.jsx created"

# Create BookCard component
cat > "src/components/BookCard.jsx" << 'EOF'
import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Star, BookOpen, Eye } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const BookCard = ({ book, showActions = true }) => {
  const { favoriteBooks, toggleFavorite, addToMyBooks } = useApp()
  const navigate = useNavigate()
  const isFavorite = favoriteBooks.includes(book.id)

  return (
    <motion.div whileHover={{ y: -8, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} className="card relative group cursor-pointer" onClick={() => navigate(\`/popular\`)}>
      {showActions && (
        <button onClick={(e) => { e.stopPropagation(); toggleFavorite(book.id) }} className={\`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-200 \${isFavorite ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'}\`}>
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      )}
      {book.hasFile && <div className="absolute top-3 left-3 z-10 px-2 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold rounded-full">BETA</div>}
      <div className="flex flex-col h-full">
        <div className="relative h-64 overflow-hidden rounded-t-xl">
          <img src={book.cover} alt={book.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-1">{book.title}</h3>
          <p className="text-sm text-gray-600 mb-2">{book.author}</p>
          <div className="flex items-center space-x-1 mb-2">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-semibold">{book.rating}</span>
            <span className="text-xs text-gray-500">• {book.pages} pages</span>
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {book.genre.slice(0, 2).map((genre, index) => <span key={index} className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">{genre}</span>)}
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">{book.description}</p>
          {showActions && (
            <div className="flex gap-2 mt-auto">
              {book.hasFile ? (
                <button onClick={(e) => { e.stopPropagation(); navigate(\`/reader/\${book.id}\`) }} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-medium hover:from-primary-600 hover:to-accent-600 transition-all duration-200">
                  <BookOpen size={16} />Read Now
                </button>
              ) : (
                <button onClick={(e) => { e.stopPropagation(); addToMyBooks(book.id) }} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-all duration-200">
                  <Eye size={16} />View Details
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
EOF

echo "✓ BookCard.jsx created"
echo "All component files created successfully!"

