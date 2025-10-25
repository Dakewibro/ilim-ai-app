#!/bin/bash

# InterestsPage
cat > src/pages/InterestsPage.jsx << 'EOF'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { interestCategories } from '../data/mockData'
import { Film, Tv, Gamepad2, Share2, Heart, BookType, Save, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const InterestsPage = () => {
  const { interests, setInterests, generateRecommendations } = useApp()
  const [localInterests, setLocalInterests] = useState(interests)
  const navigate = useNavigate()

  const categories = [
    { key: 'films', label: 'Films & Movies', icon: Film, color: 'from-red-400 to-pink-500' },
    { key: 'anime', label: 'Anime & Manga', icon: Tv, color: 'from-purple-400 to-indigo-500' },
    { key: 'games', label: 'Video Games', icon: Gamepad2, color: 'from-blue-400 to-cyan-500' },
    { key: 'socialMedia', label: 'Social Media Content', icon: Share2, color: 'from-green-400 to-emerald-500' },
    { key: 'hobbies', label: 'Hobbies & Activities', icon: Heart, color: 'from-orange-400 to-yellow-500' },
    { key: 'genres', label: 'Book Genres', icon: BookType, color: 'from-pink-400 to-rose-500' },
  ]

  const toggleInterest = (category, item) => {
    setLocalInterests(prev => ({
      ...prev,
      [category]: prev[category].includes(item) ? prev[category].filter(i => i !== item) : [...prev[category], item]
    }))
  }

  const handleSave = () => {
    setInterests(localInterests)
    generateRecommendations()
    navigate('/recommendations')
  }

  const totalSelected = Object.values(localInterests).reduce((sum, arr) => sum + arr.length, 0)

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-2xl gradient-bg">
            <Sparkles className="text-white" size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4">Tell Us What You Love</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Select your interests across different categories. We'll use this to recommend books that match your taste.
        </p>
        {totalSelected > 0 && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-medium">
            <Sparkles size={16} />
            {totalSelected} interests selected
          </motion.div>
        )}
      </motion.div>

      <div className="space-y-8">
        {categories.map((category, categoryIndex) => {
          const Icon = category.icon
          const selectedCount = localInterests[category.key]?.length || 0

          return (
            <motion.div key={category.key} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: categoryIndex * 0.1 }} className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{category.label}</h2>
                    {selectedCount > 0 && <p className="text-sm text-gray-600">{selectedCount} selected</p>}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {interestCategories[category.key].map((item, index) => {
                  const isSelected = localInterests[category.key]?.includes(item)
                  return (
                    <motion.button key={index} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={() => toggleInterest(category.key, item)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        isSelected ? `bg-gradient-to-r ${category.color} text-white shadow-lg` : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}>
                      {item}
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sticky bottom-8 flex justify-center">
        <button onClick={handleSave} disabled={totalSelected === 0}
          className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all duration-300 transform hover:scale-105 ${
            totalSelected === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'gradient-bg text-white hover:shadow-3xl'
          }`}>
          <Save size={24} />
          Save & Get Recommendations
        </button>
      </motion.div>
    </div>
  )
}

export default InterestsPage
EOF

echo "✓ InterestsPage created"

# RecommendationsPage
cat > src/pages/RecommendationsPage.jsx << 'EOF'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import BookCard from '../components/BookCard'
import { Sparkles, TrendingUp, ChevronDown, ChevronUp, Lightbulb, Target } from 'lucide-react'

const RecommendationsPage = () => {
  const { recommendations } = useApp()
  const [expandedReasoning, setExpandedReasoning] = useState(null)

  const toggleReasoning = (id) => {
    setExpandedReasoning(expandedReasoning === id ? null : id)
  }

  const getMatchColor = (score) => {
    if (score >= 90) return 'from-green-400 to-emerald-500'
    if (score >= 80) return 'from-blue-400 to-cyan-500'
    if (score >= 70) return 'from-yellow-400 to-orange-500'
    return 'from-gray-400 to-gray-500'
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-2xl gradient-bg">
            <Sparkles className="text-white" size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4">Your Personalized Recommendations</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Based on your unique interests, we've found these perfect matches for you.
        </p>
      </motion.div>

      {recommendations.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-12 text-center">
          <Lightbulb size={64} className="mx-auto mb-4 text-gray-400" />
          <h3 className="text-2xl font-bold mb-2">No Recommendations Yet</h3>
          <p className="text-gray-600 mb-6">Add your interests to get personalized book recommendations!</p>
          <a href="/interests" className="btn-primary inline-block">Set Your Interests</a>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {recommendations.map((rec, index) => (
            <motion.div key={rec.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
              className="card overflow-hidden">
              <div className="grid md:grid-cols-3 gap-6 p-6">
                <div className="md:col-span-1">
                  <BookCard book={rec.book} showActions={true} />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${getMatchColor(rec.matchScore)} flex items-center justify-center`}>
                      <div className="absolute inset-2 bg-white rounded-full flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-gray-900">{rec.matchScore}</span>
                        <span className="text-xs text-gray-600">Match</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="text-primary-600" size={20} />
                        <h3 className="text-xl font-bold">Why This Book?</h3>
                      </div>
                      <p className="text-gray-700">{rec.reasoning.summary}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {rec.reasoning.matchedInterests.map((interest, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700 rounded-full text-sm font-medium">
                        {interest}
                      </span>
                    ))}
                  </div>
                  <div className="border-t pt-4">
                    <button onClick={() => toggleReasoning(rec.id)}
                      className="flex items-center justify-between w-full text-left font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                      <span className="flex items-center gap-2">
                        <Lightbulb size={20} />
                        Detailed Reasoning
                      </span>
                      {expandedReasoning === rec.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                    <AnimatePresence>
                      {expandedReasoning === rec.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }} className="overflow-hidden">
                          <ul className="mt-4 space-y-3">
                            {rec.reasoning.details.map((detail, idx) => (
                              <motion.li key={idx} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                                className="flex gap-3 text-gray-700">
                                <span className="text-primary-600 font-bold">•</span>
                                <span>{detail}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {recommendations.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="card p-8 gradient-bg text-white text-center">
          <TrendingUp size={48} className="mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Want More Recommendations?</h3>
          <p className="mb-6">Update your interests to discover even more books tailored to your taste.</p>
          <a href="/interests" className="inline-block px-8 py-3 bg-white text-primary-600 rounded-lg font-bold hover:bg-gray-100 transition-all">
            Update Interests
          </a>
        </motion.div>
      )}
    </div>
  )
}

export default RecommendationsPage
EOF

echo "✓ RecommendationsPage created"

echo "✅ All pages created successfully!"
