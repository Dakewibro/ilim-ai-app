#!/bin/bash

# ProfilePage
cat > src/pages/ProfilePage.jsx << 'EOF'
import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { User, BookOpen, Calendar, Award, TrendingUp, Clock, Heart } from 'lucide-react'

const ProfilePage = () => {
  const { user, myBooks, favoriteBooks, readBooks, readingTime, popularBooks } = useApp()
  const totalReadingSeconds = Object.values(readingTime).reduce((sum, time) => sum + time, 0)
  const totalReadingHours = Math.floor(totalReadingSeconds / 3600)
  const totalReadingMinutes = Math.floor((totalReadingSeconds % 3600) / 60)
  const favoriteBooksList = popularBooks.filter(book => favoriteBooks.includes(book.id))
  const avgRating = favoriteBooksList.length > 0 ? (favoriteBooksList.reduce((sum, book) => sum + book.rating, 0) / favoriteBooksList.length).toFixed(1) : 0

  const stats = [
    { icon: BookOpen, label: 'Books Read', value: readBooks.length, color: 'from-blue-400 to-cyan-500' },
    { icon: Heart, label: 'Favorites', value: favoriteBooks.length, color: 'from-red-400 to-pink-500' },
    { icon: Clock, label: 'Reading Time', value: `${totalReadingHours}h ${totalReadingMinutes}m`, color: 'from-green-400 to-emerald-500' },
    { icon: TrendingUp, label: 'Day Streak', value: user.readingStreak, color: 'from-orange-400 to-yellow-500' }
  ]

  const achievements = [
    { icon: Award, title: 'Early Adopter', description: 'Joined during beta', earned: true, color: 'from-purple-400 to-indigo-500' },
    { icon: BookOpen, title: 'Bookworm', description: 'Read 10+ books', earned: readBooks.length >= 10, color: 'from-blue-400 to-cyan-500' },
    { icon: TrendingUp, title: 'Focused Reader', description: '7+ day streak', earned: user.readingStreak >= 7, color: 'from-green-400 to-emerald-500' },
    { icon: Heart, title: 'Curator', description: '20+ favorites', earned: favoriteBooks.length >= 20, color: 'from-red-400 to-pink-500' }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <motion.div whileHover={{ scale: 1.05 }} className="relative">
            <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full ring-4 ring-primary-500" />
            <div className="absolute -bottom-2 -right-2 w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {user.readingStreak}
            </div>
          </motion.div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-bold mb-2">{user.name}</h1>
            <p className="text-gray-600 mb-4">{user.email}</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={18} />
                <span>Joined {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
          <button className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-all">
            Edit Profile
          </button>
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.05 }} className="card p-6">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                <Icon className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card p-8">
        <h2 className="text-2xl font-bold mb-6">Reading Insights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-gray-600 mb-2">Total Books in Library</div>
            <div className="text-3xl font-bold text-primary-600">{myBooks.length}</div>
          </div>
          <div>
            <div className="text-gray-600 mb-2">Average Rating of Favorites</div>
            <div className="text-3xl font-bold text-yellow-600">★ {avgRating}</div>
          </div>
          <div>
            <div className="text-gray-600 mb-2">Completion Rate</div>
            <div className="text-3xl font-bold text-green-600">
              {myBooks.length > 0 ? Math.round((readBooks.length / myBooks.length) * 100) : 0}%
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card p-8">
        <h2 className="text-2xl font-bold mb-6">Achievements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div key={index} whileHover={{ scale: achievement.earned ? 1.05 : 1 }}
                className={`p-6 rounded-xl border-2 transition-all ${
                  achievement.earned ? `bg-gradient-to-br ${achievement.color} text-white border-transparent shadow-lg` : 'bg-gray-100 text-gray-400 border-gray-300'
                }`}>
                <Icon size={32} className="mb-3" />
                <h3 className="font-bold mb-1">{achievement.title}</h3>
                <p className={`text-sm ${achievement.earned ? 'text-white/90' : 'text-gray-500'}`}>{achievement.description}</p>
                {achievement.earned && <div className="mt-3 text-xs font-semibold">✓ UNLOCKED</div>}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card p-8">
        <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {readBooks.slice(0, 5).map((bookId, index) => {
            const book = popularBooks.find(b => b.id === bookId)
            if (!book) return null
            return (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <BookOpen className="text-primary-600" size={24} />
                <div className="flex-1">
                  <div className="font-medium">{book.title}</div>
                  <div className="text-sm text-gray-600">by {book.author}</div>
                </div>
                <div className="text-sm text-gray-500">Completed</div>
              </motion.div>
            )
          })}
          {readBooks.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              No reading activity yet. Start reading to see your history!
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default ProfilePage
EOF

echo "✓ ProfilePage created"

