#!/bin/bash

# ForumPage
cat > src/pages/ForumPage.jsx << 'EOF'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { MessageSquare, ThumbsUp, ThumbsDown, Send, PlusCircle, X, BookOpen } from 'lucide-react'

const ForumPage = () => {
  const { forumPosts, addForumPost, voteOnPost, readBooks, popularBooks } = useApp()
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [newPost, setNewPost] = useState({ bookId: '', title: '', content: '' })
  const readBooksList = popularBooks.filter(book => readBooks.includes(book.id))

  const handleCreatePost = (e) => {
    e.preventDefault()
    if (newPost.bookId && newPost.title && newPost.content) {
      const selectedBook = popularBooks.find(b => b.id === parseInt(newPost.bookId))
      addForumPost({ ...newPost, bookId: parseInt(newPost.bookId), bookTitle: selectedBook?.title || 'Unknown' })
      setNewPost({ bookId: '', title: '', content: '' })
      setShowCreatePost(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)
    if (diffMins < 60) return `${diffMins} minutes ago`
    if (diffHours < 24) return `${diffHours} hours ago`
    if (diffDays < 7) return `${diffDays} days ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-2xl gradient-bg">
            <MessageSquare className="text-white" size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4 text-center">Discussion Forum</h1>
        <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto">Share your thoughts and discuss books with fellow readers</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center">
        <button onClick={() => setShowCreatePost(true)} disabled={readBooksList.length === 0}
          className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform hover:scale-105 ${
            readBooksList.length === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'gradient-bg text-white hover:shadow-2xl'
          }`}>
          <PlusCircle size={24} />
          Create Discussion
        </button>
      </motion.div>

      {readBooksList.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6 text-center bg-yellow-50 border border-yellow-200">
          <p className="text-gray-700">
            📚 You need to read at least one book before creating a discussion. Start reading from our{' '}
            <a href="/popular" className="text-primary-600 font-bold hover:underline">popular books</a>!
          </p>
        </motion.div>
      )}

      <AnimatePresence>
        {showCreatePost && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowCreatePost(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Create Discussion</h2>
                <button onClick={() => setShowCreatePost(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleCreatePost} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Book (Must be marked as read)</label>
                  <select value={newPost.bookId} onChange={(e) => setNewPost({ ...newPost, bookId: e.target.value })} className="input-field" required>
                    <option value="">Choose a book...</option>
                    {readBooksList.map(book => (
                      <option key={book.id} value={book.id}>{book.title} by {book.author}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Discussion Title</label>
                  <input type="text" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="input-field" placeholder="What's your discussion about?" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Assessment</label>
                  <textarea value={newPost.content} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    className="input-field min-h-[200px] resize-y" placeholder="Share your thoughts..." required />
                </div>
                <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
                  <Send size={20} />
                  Post Discussion
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6">
        {forumPosts.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-12 text-center">
            <MessageSquare size={64} className="mx-auto mb-4 text-gray-400" />
            <h3 className="text-2xl font-bold mb-2">No Discussions Yet</h3>
            <p className="text-gray-600">Be the first to start a discussion!</p>
          </motion.div>
        ) : (
          forumPosts.map((post, index) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
              className="card p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full ring-2 ring-primary-500" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg">{post.author}</h3>
                    <span className="text-sm text-gray-500">• {formatDate(post.date)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <BookOpen size={14} />
                    <span>{post.bookTitle}</span>
                  </div>
                </div>
              </div>
              <h2 className="text-xl font-bold mb-3 text-gray-900">{post.title}</h2>
              <p className="text-gray-700 mb-4 whitespace-pre-line">{post.content}</p>
              <div className="flex items-center gap-4 pt-4 border-t">
                <button onClick={() => voteOnPost(post.id, 'useful')}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
                  <ThumbsUp size={18} />
                  <span className="font-medium">{post.useful}</span>
                  <span className="text-sm">Useful</span>
                </button>
                <button onClick={() => voteOnPost(post.id, 'notUseful')}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                  <ThumbsDown size={18} />
                  <span className="font-medium">{post.notUseful}</span>
                  <span className="text-sm">Not Useful</span>
                </button>
                <div className="ml-auto flex items-center gap-2 text-gray-500">
                  <MessageSquare size={18} />
                  <span className="text-sm">{post.replies} replies</span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

export default ForumPage
EOF

echo "✓ ForumPage created"

