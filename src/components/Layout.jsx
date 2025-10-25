import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Home, BookOpen, Star, TrendingUp, User, MessageSquare, 
  FileText, Library, X, Search, Bell, Settings, Moon, Sun 
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const Layout = ({ children }) => {
  const [showSettings, setShowSettings] = useState(false)
  const { darkMode, setDarkMode } = useApp()
  const location = useLocation()

  // Apply dark mode class to html element
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/interests', label: 'My Interests', icon: Star },
    { path: '/recommendations', label: 'Recommendations', icon: BookOpen },
    { path: '/popular', label: 'Popular Books', icon: TrendingUp },
    { path: '/my-books', label: 'My Books', icon: Library },
    { path: '/forum', label: 'Forum', icon: MessageSquare },
    { path: '/reviews', label: 'Reviews', icon: FileText },
    { path: '/profile', label: 'Profile', icon: User },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50'}`}>
      {/* Header with Horizontal Navigation */}
      <header className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white'} shadow-md sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Row: Logo + Search + Profile */}
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                <BookOpen className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                Ilim
              </span>
            </Link>

            {/* Search bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
                <input
                  type="text"
                  placeholder="Search books, authors, topics..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-2">
              <button className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} relative`}>
                <Bell size={22} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button onClick={() => setShowSettings(true)} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                <Settings size={22} />
              </button>
              <Link to="/profile">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="Profile"
                  className="w-10 h-10 rounded-full ring-2 ring-primary-500 hover:ring-4 transition-all"
                />
              </Link>
            </div>
          </div>

          {/* Bottom Row: Horizontal Navigation */}
          <div className="border-t dark:border-gray-700">
            <nav className="flex overflow-x-auto scrollbar-hide py-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 mx-1 rounded-lg transition-all duration-200 whitespace-nowrap ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                        : darkMode 
                          ? 'hover:bg-gray-700 text-gray-300' 
                          : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="font-medium text-sm">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowSettings(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white'} rounded-2xl p-8 max-w-md w-full`} onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Settings</h2>
                <button onClick={() => setShowSettings(false)} className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}>
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-lg border border-gray-300">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="text-blue-400" size={24} /> : <Sun className="text-yellow-500" size={24} />}
                    <div>
                      <h3 className="font-semibold">Dark Mode</h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {darkMode ? 'Dark theme enabled' : 'Light theme enabled'}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setDarkMode(!darkMode)}
                    className={`relative w-14 h-8 rounded-full transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}>
                    <motion.div layout transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`absolute top-1 ${darkMode ? 'left-7' : 'left-1'} w-6 h-6 bg-white rounded-full shadow-md`} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content - No Sidebar */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}

export default Layout
