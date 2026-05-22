import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { MessageSquare, ThumbsUp, ThumbsDown, Send, PlusCircle, X, BookOpen, Mail, Sparkles } from 'lucide-react'

const ForumPage = () => {
  const { forumPosts, addForumPost, voteOnPost, userVotes, readBooks, popularBooks, darkMode, getUserProfile } = useApp()
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [newPost, setNewPost] = useState({ bookId: '', title: '', content: '' })
  const readBooksList = popularBooks.filter(book => readBooks.includes(book.id))
  const [selectedProfile, setSelectedProfile] = useState(null)
  const [showProfileModal, setShowProfileModal] = useState(false)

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

  const handleAvatarClick = (authorName) => {
    const profile = getUserProfile(authorName)
    if (profile) {
      setSelectedProfile(profile)
      setShowProfileModal(true)
    } else {
      setSelectedProfile({
        name: authorName,
        avatar: 'https://i.pravatar.cc/150?u=unknown',
        email: 'hidden',
      })
      setShowProfileModal(true)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="page-shell text-center">
        <div className="flex justify-center mb-4">
          <div className="icon-well gradient-bg text-white">
            <MessageSquare className="text-white" size={32} />
          </div>
        </div>
        <h1 className="mb-4 text-center text-3xl font-semibold sm:text-4xl">Discussion Forum</h1>
        <p className={`mx-auto max-w-2xl text-center text-base ${darkMode ? 'text-gray-400' : 'text-cafeEscuro/70'} sm:text-xl`}>Share your thoughts and discuss books with fellow readers</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center">
        <button onClick={() => setShowCreatePost(true)} disabled={readBooksList.length === 0}
          className={`flex w-full max-w-md items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-base font-bold shadow-lg transition-all duration-300 transform hover:scale-105 sm:w-auto sm:max-w-none sm:px-8 sm:py-4 sm:text-lg ${
            readBooksList.length === 0 ? 'bg-beige-300 text-beige-700 cursor-not-allowed' : 'bg-primary-700 text-white hover:bg-primary-800 hover:shadow-2xl'
          }`}>
          <PlusCircle size={24} />
          Create Discussion
        </button>
      </motion.div>

      {readBooksList.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`card p-6 text-center ${darkMode ? 'bg-yellow-900/20 border border-yellow-700' : 'bg-white/80 border border-primary-200'}`}>
            <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
              📚 You need to read at least one book before creating a discussion. Start reading from our{' '}
            <a href="/popular" className="text-primary-700 font-bold hover:underline">popular books</a>!
            </p>
          </motion.div>
      )}

      <AnimatePresence>
        {showCreatePost && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowCreatePost(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-beige-50/96 text-cafeEscuro border border-white/75 shadow-soft backdrop-blur-xl'} rounded-[30px] p-5 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto`} onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Create Discussion</h2>
                <button onClick={() => setShowCreatePost(false)} className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}>
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleCreatePost} className="space-y-6">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Select Book (Must be marked as read)</label>
                  <select value={newPost.bookId} onChange={(e) => setNewPost({ ...newPost, bookId: e.target.value })} className="input-field" required>
                    <option value="">Choose a book...</option>
                    {readBooksList.map(book => (
                      <option key={book.id} value={book.id}>{book.title} by {book.author}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Discussion Title</label>
                  <input type="text" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="input-field" placeholder="What's your discussion about?" required />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Your Assessment</label>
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

      <AnimatePresence>
        {showProfileModal && selectedProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowProfileModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-beige-50/96 text-cafeEscuro border border-white/75 shadow-soft backdrop-blur-xl'} rounded-[30px] p-5 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Profile</h2>
                <button
                  onClick={() => setShowProfileModal(false)}
                  className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col items-center text-center">
                  <img
                    src={selectedProfile.avatar}
                    alt={selectedProfile.name}
                    className="w-24 h-24 rounded-full ring-4 ring-primary-500 object-cover mb-4"
                  />
                  <h3 className="text-2xl font-bold">{selectedProfile.name}</h3>
                  {selectedProfile.email && selectedProfile.email !== 'hidden' ? (
                    <div className={`flex items-center gap-2 mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <Mail size={16} />
                      <span className="text-sm">{selectedProfile.email}</span>
                    </div>
                  ) : (
                    <p className={`text-sm mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Email hidden for privacy
                    </p>
                  )}
                </div>

                {selectedProfile.aboutMe && (
                  <div>
                    <h4 className={`font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>About Me</h4>
                    <p className={`whitespace-pre-line ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {selectedProfile.aboutMe}
                    </p>
                  </div>
                )}

                {selectedProfile.aiSummary && (
                  <div className={`p-4 rounded-lg ${darkMode ? 'bg-purple-900/30 border border-purple-700' : 'bg-purple-50 border border-purple-200'}`}>
                    <h4 className={`font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-purple-300' : 'text-purple-800'}`}>
                      <Sparkles size={18} />
                      AI Summary of Interests
                    </h4>
                    <p className={`${darkMode ? 'text-purple-200' : 'text-purple-700'}`}>
                      {selectedProfile.aiSummary}
                    </p>
                  </div>
                )}

                {!selectedProfile.aboutMe && !selectedProfile.aiSummary && (
                  <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'} italic`}>
                    No bio information shared yet.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6">
        {forumPosts.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-12 text-center">
            <MessageSquare size={64} className={`mx-auto mb-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <h3 className="text-2xl font-bold mb-2">No Discussions Yet</h3>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Be the first to start a discussion!</p>
          </motion.div>
        ) : (
          forumPosts.map((post, index) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
              className="card p-5 transition-shadow hover:shadow-xl sm:p-6">
              <div className="mb-4 flex items-start gap-4">
                <button
                  onClick={() => handleAvatarClick(post.author)}
                  className="hover:ring-4 hover:ring-primary-300 rounded-full transition-all"
                >
                  <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full ring-2 ring-primary-500" />
                </button>
                <div className="flex-1">
                  <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                    <h3 className="font-bold text-lg">{post.author}</h3>
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>• {formatDate(post.date)}</span>
                  </div>
                  <div className={`flex items-center gap-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <BookOpen size={14} />
                    <span>{post.bookTitle}</span>
                  </div>
                </div>
              </div>
              <h2 className="text-xl font-bold mb-3">{post.title}</h2>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4 whitespace-pre-line`}>{post.content}</p>
              <div className={`flex flex-wrap items-center gap-3 pt-4 border-t ${darkMode ? 'border-gray-700' : ''}`}>
                <button onClick={() => voteOnPost(post.id, 'useful')}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-colors ${
                    userVotes[post.id] === 'useful' 
                      ? 'bg-green-600/80 text-white' 
                      : darkMode ? 'bg-green-900/40 text-green-400 hover:bg-green-900/60' : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}>
                  <ThumbsUp size={18} />
                  <span className="font-medium">{post.useful}</span>
                  <span className="text-sm">Useful</span>
                </button>
                <button onClick={() => voteOnPost(post.id, 'notUseful')}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-colors ${
                    userVotes[post.id] === 'notUseful' 
                      ? darkMode ? 'bg-gray-600/80 text-white' : 'bg-gray-400 text-white'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                  <ThumbsDown size={18} />
                  <span className="font-medium">{post.notUseful}</span>
                  <span className="text-sm">Not Useful</span>
                </button>
                <div className={`flex w-full items-center gap-2 sm:ml-auto sm:w-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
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
