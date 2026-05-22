import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import BookCard from '../components/BookCard'
import { Sparkles, TrendingUp, ChevronDown, ChevronUp, Lightbulb, Target, Gem, Star, ThumbsUp, ThumbsDown } from 'lucide-react'

const RecommendationsPage = () => {
  const { recommendations, darkMode, recommendationFeedback, saveRecommendationFeedback } = useApp()
  const [expandedReasoning, setExpandedReasoning] = useState(null)

  const toggleReasoning = (id) => {
    setExpandedReasoning(expandedReasoning === id ? null : id)
  }

  const handleFeedback = (recommendationId, isHelpful) => {
    saveRecommendationFeedback(recommendationId, isHelpful)
  }

  // Separate recommendations by type
  const nicheRecs = recommendations.filter(r => r.type === 'niche')
  const popularRecs = recommendations.filter(r => r.type === 'popular')

  const getMatchColor = (score) => {
    if (score >= 90) return 'from-olive-700 to-primary-700'
    if (score >= 80) return 'from-primary-800 to-beige-700'
    if (score >= 70) return 'from-primary-700 to-accent-700'
    return 'from-beige-700 to-cafeEscuro'
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="page-shell text-center">
        <div className="flex justify-center mb-4">
          <div className="icon-well gradient-bg text-white">
            <Sparkles className="text-white" size={32} />
          </div>
        </div>
        <h1 className="mb-4 text-3xl font-semibold sm:text-4xl">Your Personalized Recommendations</h1>
        <p className={`mx-auto max-w-2xl text-base ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/70'} sm:text-xl`}>
          We've curated both hidden gems and popular favorites just for you.
        </p>
      </motion.div>

      {recommendations.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-8 text-center sm:p-12">
          <Sparkles size={64} className={`mx-auto mb-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
          <h3 className="text-2xl font-bold mb-2">No Recommendations Yet</h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
            Add your interests to get personalized book recommendations!
          </p>
          <a href="/interests" className="btn-primary inline-block">Set Your Interests</a>
        </motion.div>
      ) : (
        <>
          {/* SECTION 1: Hidden Gems (4 books) */}
          {nicheRecs.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3 sm:items-center">
                <div className="p-3 bg-gradient-to-br from-accent-400 to-accent-600 rounded-card shadow-softer">
                  <Gem className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold sm:text-2xl">Hidden Gems For You</h2>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Overlooked books that perfectly match your interests
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {nicheRecs.map((rec, index) => (
                  <RecommendationCard 
                    key={rec.id} 
                    rec={rec} 
                    index={index}
                    expandedReasoning={expandedReasoning}
                    toggleReasoning={toggleReasoning}
                    darkMode={darkMode}
                    feedback={recommendationFeedback[rec.id]}
                    onFeedback={handleFeedback}
                  />
                ))}
              </div>
            </div>
          )}

          {/* SECTION 2: Popular Picks (2 books) */}
          {popularRecs.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3 sm:items-center">
                <div className="p-3 bg-gradient-to-br from-primary-400 to-primary-600 rounded-card shadow-softer">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold sm:text-2xl">Trending Books You'll Love</h2>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Popular, highly-rated books that match your profile
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {popularRecs.map((rec, index) => (
                  <RecommendationCard 
                    key={rec.id} 
                    rec={rec} 
                    index={index}
                    expandedReasoning={expandedReasoning}
                    toggleReasoning={toggleReasoning}
                    darkMode={darkMode}
                    feedback={recommendationFeedback[rec.id]}
                    onFeedback={handleFeedback}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Update Interests CTA */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.5 }}
            className="page-shell overflow-hidden p-6 text-center text-white sm:p-8"
          >
            <div className="absolute inset-0 gradient-bg opacity-95" />
            <div className="relative z-10">
            <TrendingUp size={48} className="mx-auto mb-4" />
            <h3 className="mb-2 text-xl font-bold sm:text-2xl">Want More Recommendations?</h3>
            <p className="mb-6">Update your interests to discover even more books tailored to your taste.</p>
            <a href="/interests" className="inline-block w-full rounded-button bg-white px-8 py-3 font-bold text-cafeEscuro transition-all hover:bg-calcarioCream sm:w-auto">
              Update Interests
            </a>
            </div>
          </motion.div>
        </>
      )}
    </div>
  )
}

// Reusable Recommendation Card Component
const RecommendationCard = ({ rec, index, expandedReasoning, toggleReasoning, darkMode, feedback, onFeedback }) => {
  const getMatchColor = (score) => {
    if (score >= 90) return 'from-olive-700 to-primary-700'
    if (score >= 80) return 'from-primary-800 to-beige-700'
    if (score >= 70) return 'from-primary-700 to-accent-700'
    return 'from-beige-700 to-cafeEscuro'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: index * 0.1 }}
      className="card overflow-hidden"
    >
      <div className="grid gap-6 p-4 sm:p-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <BookCard book={rec.book} showActions={true} />
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className={`relative mx-auto h-20 w-20 rounded-full bg-gradient-to-br ${getMatchColor(rec.matchScore)} flex items-center justify-center shadow-softer sm:mx-0 sm:h-24 sm:w-24`}>
              <div className={`absolute inset-2 ${darkMode ? 'bg-gray-800' : 'bg-calcarioCream'} rounded-full flex flex-col items-center justify-center`}>
                <span className="text-xl font-bold sm:text-2xl">{rec.matchScore}</span>
                <span className="text-xs">Match</span>
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="mb-2 flex items-center justify-center gap-2 sm:justify-start">
                <Target className="text-primary-600" size={20} />
                <h3 className="text-lg font-bold sm:text-xl">Why This Book?</h3>
              </div>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {rec.reasoning.summary}
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {rec.reasoning.matchedInterests.map((interest, idx) => (
              <span 
                key={idx} 
                className={`px-3 py-1 ${darkMode ? 'bg-primary-900/40 text-primary-400' : 'bg-gradient-to-r from-primary-100 to-accent-100 text-cafeEscuro'} rounded-full text-sm font-medium`}
              >
                {interest}
              </span>
            ))}
          </div>

          <div className={`border-t ${darkMode ? 'border-gray-700' : ''} pt-4`}>
            <button 
              onClick={() => toggleReasoning(rec.id)}
              className="flex items-center justify-between w-full text-left font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Lightbulb size={20} />
                Detailed Reasoning
              </span>
              {expandedReasoning === rec.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            <AnimatePresence>
              {expandedReasoning === rec.id && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <ul className="mt-4 space-y-3">
                    {rec.reasoning.details.map((detail, idx) => (
                      <motion.li 
                        key={idx} 
                        initial={{ opacity: 0, x: -20 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        transition={{ delay: idx * 0.1 }}
                        className={`flex gap-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                      >
                        <span className="text-primary-600 font-bold">•</span>
                        <span>{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Feedback Buttons */}
          <div className={`border-t ${darkMode ? 'border-gray-700' : ''} pt-4`}>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
              Was this recommendation helpful?
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onFeedback(rec.id, true)}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-colors sm:justify-start ${
                  feedback === true
                    ? 'bg-green-600 text-white'
                    : darkMode 
                      ? 'bg-gray-700 text-gray-300 hover:bg-green-900/40 hover:text-green-400' 
                      : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-700'
                }`}
              >
                <ThumbsUp size={18} />
                <span className="text-sm font-medium">Yes, helpful!</span>
              </button>
              <button
                onClick={() => onFeedback(rec.id, false)}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-colors sm:justify-start ${
                  feedback === false
                    ? darkMode ? 'bg-gray-600 text-white' : 'bg-gray-400 text-white'
                    : darkMode 
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <ThumbsDown size={18} />
                <span className="text-sm font-medium">Not really</span>
              </button>
            </div>
            {feedback !== undefined && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Thank you for your feedback! This helps us improve our recommendations.
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default RecommendationsPage
