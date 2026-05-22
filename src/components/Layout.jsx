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
  const { darkMode, setDarkMode, user } = useApp()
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
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950 text-white' : 'text-cafeEscuro'}`}>
      {!darkMode && (
        <>
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-primary-300/18 blur-3xl animate-float-slow" />
            <div className="absolute right-[-5rem] top-12 h-80 w-80 rounded-full bg-lavender-300/24 blur-3xl animate-float-slower" />
            <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-mint-300/18 blur-3xl animate-drift" />
            <div className="absolute right-[18%] top-[35%] h-64 w-64 rounded-full bg-sky-300/18 blur-3xl animate-float-slower" />
          </div>
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.45),transparent_40%)]" />
        </>
      )}

      <header className={`sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4 ${darkMode ? '' : ''}`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className={`${darkMode ? 'bg-gray-900/85 border-white/10' : 'bg-beige-50/92 border-white/75'} rounded-[30px] border shadow-softer backdrop-blur-xl`}>
            <div className="flex justify-between items-center h-16 px-3 sm:px-4 md:px-5">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-card bg-gradient-to-br from-primary-700 to-accent-700 shadow-softer flex items-center justify-center">
                <BookOpen className="text-white" size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-semibold tracking-[0.02em] sm:text-2xl">
                Ilim
                </span>
                <span className={`hidden md:block text-xs ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/60'}`}>
                  Reading, designed with care
                </span>
              </div>
            </Link>

            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-cafeEscuro/45'}`} size={18} />
                <input
                  type="text"
                  placeholder="Search books, authors, topics..."
                  className="input-field w-full pl-11 pr-4 py-3 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <button className={`relative p-2.5 rounded-full ${darkMode ? 'bg-gray-800/80 hover:bg-gray-800' : 'bg-beige-50/95 hover:bg-white'} shadow-softer`}>
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full"></span>
              </button>
              <button onClick={() => setShowSettings(true)} className={`p-2.5 rounded-full ${darkMode ? 'bg-gray-800/80 hover:bg-gray-800' : 'bg-beige-50/95 hover:bg-white'} shadow-softer`}>
                <Settings size={20} />
              </button>
              <Link to="/profile">
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="w-10 h-10 rounded-full ring-2 ring-accent-400/70 shadow-softer hover:ring-4 transition-all object-cover"
                />
              </Link>
            </div>
          </div>

            <div className={`border-t ${darkMode ? 'border-white/10' : 'border-white/45'}`}>
              <nav className="flex overflow-x-auto overscroll-x-contain scrollbar-hide px-1.5 py-2 sm:px-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-1.5 px-3 py-2 mx-0.5 rounded-full transition-all duration-300 whitespace-nowrap sm:gap-2 sm:px-4 sm:mx-1 ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-primary-700 to-accent-700 text-white shadow-soft'
                        : darkMode
                          ? 'hover:bg-gray-800 text-gray-300'
                          : 'text-cafeEscuro/72 hover:bg-beige-50 hover:text-cafeEscuro'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="font-medium text-xs sm:text-sm">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
        </div>
      </header>

      <AnimatePresence>
        {showSettings && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowSettings(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`${darkMode ? 'bg-gray-900 text-white border-white/10' : 'bg-beige-50/96 text-cafeEscuro border-white/75'} rounded-[30px] border p-8 max-w-md w-full shadow-soft backdrop-blur-xl`} onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Settings</h2>
                <button onClick={() => setShowSettings(false)} className={`p-2 rounded-full ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-white'} transition-colors`}>
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-6">
                <div className={`flex items-center justify-between p-4 rounded-card border ${darkMode ? 'border-white/10 bg-gray-800/80' : 'border-white/75 bg-beige-50/95'} shadow-softer`}>
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="text-primary-300" size={24} /> : <Sun className="text-primary-600" size={24} />}
                    <div>
                      <h3 className="font-semibold">Dark Mode</h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/65'}`}>
                        {darkMode ? 'Dark theme enabled' : 'Light theme enabled'}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setDarkMode(!darkMode)}
                    className={`relative w-14 h-8 rounded-full transition-colors ${darkMode ? 'bg-primary-600' : 'bg-beige-300'}`}>
                    <motion.div layout transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`absolute top-1 ${darkMode ? 'left-7' : 'left-1'} w-6 h-6 bg-white rounded-full shadow-md`} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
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
