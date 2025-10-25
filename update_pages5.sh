#!/bin/bash

# ReviewsPage
cat > src/pages/ReviewsPage.jsx << 'EOF'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { FileText, Star, ThumbsUp, BookOpen, Filter, CheckCircle } from 'lucide-react'

const ReviewsPage = () => {
  const { reviews } = useApp()
  const [filterType, setFilterType] = useState('All')
  const [sortBy, setSortBy] = useState('recent')
  const reviewTypes = ['All', 'Book Critic', 'Psychology Expert', 'Literary Critic', 'Bookworm']

  let filteredReviews = reviews
  if (filterType !== 'All') filteredReviews = reviews.filter(review => review.reviewerType === filterType)

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.date) - new Date(a.date)
    if (sortBy === 'popular') return b.likes - a.likes
    if (sortBy === 'rating') return b.rating - a.rating
    return 0
  })

  const getReviewerBadgeColor = (type) => {
    switch (type) {
      case 'Book Critic': return 'from-purple-400 to-indigo-500'
      case 'Psychology Expert': return 'from-blue-400 to-cyan-500'
      case 'Literary Critic': return 'from-pink-400 to-rose-500'
      default: return 'from-gray-400 to-gray-500'
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-2xl gradient-bg">
            <FileText className="text-white" size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4 text-center">Expert Reviews</h1>
        <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto">
          Read professional reviews from book critics, experts, and passionate readers
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="text-primary-600" size={20} />
          <h2 className="text-lg font-bold">Filters</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reviewer Type</label>
            <div className="flex flex-wrap gap-2">
              {reviewTypes.map(type => (
                <button key={type} onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    filterType === type ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-field">
              <option value="recent">Most Recent</option>
              <option value="popular">Most Liked</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </motion.div>

      <div className="flex justify-between items-center">
        <p className="text-gray-600">
          Showing <span className="font-bold text-gray-900">{sortedReviews.length}</span> reviews
        </p>
      </div>

      <div className="space-y-6">
        {sortedReviews.map((review, index) => (
          <motion.div key={review.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
            className="card p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <img src={review.avatar} alt={review.reviewer} className="w-14 h-14 rounded-full ring-2 ring-primary-500" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg">{review.reviewer}</h3>
                  {review.verified && <CheckCircle size={18} className="text-blue-500" title="Verified Reviewer" />}
                </div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white bg-gradient-to-r ${getReviewerBadgeColor(review.reviewerType)}`}>
                  {review.reviewerType}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">
                  {new Date(review.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-4 px-4 py-2 bg-gray-50 rounded-lg">
              <BookOpen size={18} className="text-primary-600" />
              <span className="font-medium text-gray-900">{review.bookTitle}</span>
            </div>
            <h2 className="text-xl font-bold mb-3 text-gray-900">{review.title}</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">{review.content}</p>
            <div className="flex items-center gap-4 pt-4 border-t">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                <ThumbsUp size={18} />
                <span className="font-medium">{review.likes}</span>
                <span className="text-sm">Helpful</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ReviewsPage
EOF

echo "✓ ReviewsPage created"

