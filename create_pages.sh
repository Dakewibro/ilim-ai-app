#!/bin/bash
echo "Creating all page files..."

# Create a minimal version of each page to get the app running
# HomePage with transparency fixes
cat > src/pages/HomePage.jsx << 'HOMEOF'
import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { BookOpen, Star, TrendingUp, MessageSquare, ArrowRight, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BookCard from '../components/BookCard'

const HomePage = () => {
  const { popularBooks, recommendations, user } = useApp()
  const heroRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    if (heroRef.current && statsRef.current) {
      const tl = gsap.timeline()
      tl.from(heroRef.current, { opacity: 0, y: 50, duration: 1, ease: 'power3.out' })
        .from(statsRef.current.children, { opacity: 0, y: 30, stagger: 0.2, duration: 0.8, ease: 'power2.out' }, '-=0.5')
    }
  }, [])

  const features = [
    { icon: Star, title: "Personalized Recommendations", description: "Get book suggestions based on your unique interests", link: "/recommendations", gradient: "from-yellow-400 to-orange-500" },
    { icon: TrendingUp, title: "Popular Books", description: "Discover trending books from Goodreads", link: "/popular", gradient: "from-green-400 to-emerald-500" },
    { icon: BookOpen, title: "Read Online", description: "Access our library with reading tracker", link: "/popular", gradient: "from-blue-400 to-cyan-500" },
    { icon: MessageSquare, title: "Discussion Forum", description: "Join conversations with fellow readers", link: "/forum", gradient: "from-purple-400 to-pink-500" }
  ]

  return (
    <div className="space-y-12">
      <motion.div ref={heroRef} className="relative overflow-hidden rounded-3xl gradient-bg p-12 text-white" style={{ opacity: 1 }}>
        <div className="relative z-10" style={{ opacity: 1 }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="flex items-center gap-2 mb-4">
            <Sparkles className="text-yellow-300" />
            <span className="text-sm font-semibold text-white">Welcome back, {user.name}!</span>
          </motion.div>
          <h1 className="text-5xl font-bold mb-4" style={{ color: '#ffffff', opacity: 1 }}>
            Discover Your Next<br />Favorite Book
          </h1>
          <p className="text-xl mb-8 max-w-2xl" style={{ color: '#ffffff', opacity: 1 }}>
            Let your interests guide you to personalized book recommendations.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/interests">
              <button className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-xl">
                Set Your Interests
              </button>
            </Link>
            <Link to="/recommendations">
              <button className="px-8 py-4 rounded-xl font-semibold hover:bg-white transition-all duration-200 border-2 shadow-lg" style={{ backgroundColor: '#ffffff', color: '#0369a1', borderColor: '#ffffff', opacity: 1 }}>
                View Recommendations
              </button>
            </Link>
          </div>
        </div>
      </motion.div>

      <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <motion.div whileHover={{ scale: 1.05 }} className="card p-6 text-center">
          <div className="text-3xl font-bold text-primary-600 mb-2">{user.booksRead}</div>
          <div className="text-sm text-gray-600">Books Read</div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="card p-6 text-center">
          <div className="text-3xl font-bold text-accent-600 mb-2">{user.readingStreak}</div>
          <div className="text-sm text-gray-600">Day Streak</div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="card p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{recommendations.length}</div>
          <div className="text-sm text-gray-600">Recommendations</div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="card p-6 text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">{popularBooks.filter(b => b.hasFile).length}</div>
          <div className="text-sm text-gray-600">Books Available</div>
        </motion.div>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-6">Explore Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ y: -8 }}>
                <Link to={feature.link}>
                  <div className="card p-6 h-full hover:shadow-2xl transition-all duration-300">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                    <div className="flex items-center text-primary-600 font-medium text-sm">
                      Explore <ArrowRight size={16} className="ml-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Trending Now</h2>
          <Link to="/popular" className="text-primary-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularBooks.slice(0, 4).map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>

      {recommendations.length > 0 && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">Recommended For You</h2>
            <Link to="/recommendations" className="text-primary-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
              View All <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.slice(0, 3).map((rec) => (
              <BookCard key={rec.id} book={rec.book} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage
HOMEOF

echo "✓ HomePage.jsx created"

# Create remaining pages as placeholders
for page in InterestsPage RecommendationsPage PopularBooksPage MyBooksPage BookReaderPage ProfilePage ForumPage ReviewsPage; do
  cat > "src/pages/${page}.jsx" << EOF
import React from 'react'

const ${page} = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="card p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">${page}</h1>
        <p className="text-gray-600">This page is being loaded...</p>
      </div>
    </div>
  )
}

export default ${page}
EOF
  echo "✓ ${page}.jsx created"
done

echo "✅ All page files created successfully!"
