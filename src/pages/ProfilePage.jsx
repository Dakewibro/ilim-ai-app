import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { User, BookOpen, Calendar, Award, TrendingUp, Clock, Heart, X, Save, Upload, Sparkles, Loader } from 'lucide-react'

const ProfilePage = () => {
  const { user, setUser, myBooks, favoriteBooks, readBooks, readingTime, popularBooks, darkMode, generateBioSummary, aiFeaturesEnabled, bioSummaryMode } = useApp()
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [editedUser, setEditedUser] = useState(user)
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [bioDraft, setBioDraft] = useState(user.aboutMe || '')
  const [summaryDraft, setSummaryDraft] = useState(user.aiSummary || '')
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false)

  useEffect(() => {
    if (!showEditProfile) {
      setEditedUser(user)
      setBioDraft(user.aboutMe || '')
      setSummaryDraft(user.aiSummary || '')
    }
  }, [user, showEditProfile])

  const handleOpenEdit = () => {
    setEditedUser(user) // Reset to current user data
    setAvatarFile(null)
    setAvatarPreview(null)
    setBioDraft(user.aboutMe || '')
    setSummaryDraft(user.aiSummary || '')
    setShowEditProfile(true)
  }

  const handleCloseEdit = () => {
    setEditedUser(user) // Reset changes
    setAvatarFile(null)
    setAvatarPreview(null)
    setBioDraft(user.aboutMe || '')
    setSummaryDraft(user.aiSummary || '')
    setShowEditProfile(false)
  }

  const handleAvatarFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check if it's an image or PDF
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'application/pdf']
      if (validTypes.includes(file.type)) {
        setAvatarFile(file)
        // For images, create preview
        if (file.type.startsWith('image/')) {
          const reader = new FileReader()
          reader.onloadend = () => {
            setAvatarPreview(reader.result)
          }
          reader.readAsDataURL(file)
        } else {
          // For PDF, use a placeholder
          setAvatarPreview('PDF')
        }
      } else {
        alert('Please upload a JPG, PNG, or PDF file')
      }
    }
  }

  const handleSaveProfile = () => {
    const updatedUser = {
      ...editedUser,
      aboutMe: bioDraft,
      aiSummary: summaryDraft,
      aiSummarySource: summaryDraft ? bioSummaryMode : '',
    }
    
    // If a new avatar file was uploaded, use the preview URL (in a real app, you'd upload to a server)
    if (avatarPreview && avatarPreview !== 'PDF') {
      updatedUser.avatar = avatarPreview
    }
    
    setUser(updatedUser)
    setShowEditProfile(false)
    setAvatarFile(null)
    setAvatarPreview(null)
  }

  const handleGenerateSummary = async () => {
    if (!bioDraft.trim()) {
      alert('Please write something in your bio first!')
      return
    }

    setIsGeneratingSummary(true)
    try {
      const summary = await generateBioSummary(bioDraft)
      setSummaryDraft(summary)
    } catch (error) {
      console.error('Error generating summary:', error)
      alert('Failed to generate summary. Please try again later.')
    } finally {
      setIsGeneratingSummary(false)
    }
  }
  const totalReadingSeconds = Object.values(readingTime).reduce((sum, time) => sum + time, 0)
  const totalReadingHours = Math.floor(totalReadingSeconds / 3600)
  const totalReadingMinutes = Math.floor((totalReadingSeconds % 3600) / 60)
  const favoriteBooksList = popularBooks.filter(book => favoriteBooks.includes(book.id))
  const avgRating = favoriteBooksList.length > 0 ? (favoriteBooksList.reduce((sum, book) => sum + book.rating, 0) / favoriteBooksList.length).toFixed(1) : 0

  const stats = [
    { icon: BookOpen, label: 'Books Read', value: readBooks.length, color: 'from-sky-700 to-beige-700' },
    { icon: Heart, label: 'Favorites', value: favoriteBooks.length, color: 'from-accent-700 to-lavender-700' },
    { icon: Clock, label: 'Reading Time', value: `${totalReadingHours}h ${totalReadingMinutes}m`, color: 'from-mint-700 to-olive-700' },
    { icon: TrendingUp, label: 'Day Streak', value: user.readingStreak, color: 'from-primary-700 to-accent-700' }
  ]

  const achievements = [
    {
      icon: Award,
      title: 'Early Adopter',
      description: 'Joined during beta',
      earned: true,
      color: 'from-lavender-300 to-sky-300',
      textClass: 'text-cafeEscuro',
      descriptionClass: 'text-cafeEscuro/75',
      unlockedClass: 'text-primary-800',
      iconClass: 'text-primary-800',
    },
    { icon: BookOpen, title: 'Bookworm', description: 'Read 10+ books', earned: readBooks.length >= 10, color: 'from-sky-700 to-beige-700' },
    {
      icon: TrendingUp,
      title: 'Focused Reader',
      description: '7+ day streak',
      earned: user.readingStreak >= 7,
      color: 'from-mint-300 to-sky-300',
      textClass: 'text-cafeEscuro',
      descriptionClass: 'text-cafeEscuro/75',
      unlockedClass: 'text-olive-800',
      iconClass: 'text-olive-800',
    },
    { icon: Heart, title: 'Curator', description: '20+ favorites', earned: favoriteBooks.length >= 20, color: 'from-accent-700 to-primary-800' }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditProfile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={handleCloseEdit}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`${darkMode ? 'bg-gray-900 text-white border-white/10' : 'bg-beige-50/96 text-cafeEscuro border-white/75'} rounded-[30px] border p-5 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-soft backdrop-blur-xl`} onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Edit Profile</h2>
                <button onClick={handleCloseEdit} className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}>
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); handleSaveProfile(); }} className="space-y-4">
                {/* Avatar Upload Section */}
                <div className="flex flex-col items-center mb-6">
                  <div className="relative mb-4">
                    <img 
                      src={avatarPreview || editedUser.avatar} 
                      alt="Avatar preview" 
                      className="w-24 h-24 rounded-full ring-4 ring-primary-500 object-cover"
                    />
                    <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 p-2 bg-primary-500 rounded-full cursor-pointer hover:bg-primary-600 transition-colors">
                      <Upload size={16} className="text-white" />
                    </label>
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/gif,application/pdf"
                      onChange={handleAvatarFileChange}
                      className="hidden"
                    />
                  </div>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} text-center`}>
                    Click the upload icon to change avatar<br/>
                    (Accepts JPG, PNG, or PDF)
                  </p>
                  {avatarFile && (
                    <p className={`text-sm mt-2 ${darkMode ? 'text-green-400' : 'text-green-600'} font-medium`}>
                      {avatarFile.name} selected
                    </p>
                  )}
                </div>
                
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Name</label>
                  <input type="text" value={editedUser.name}
                    onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                    className="input-field"
                    required />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Email</label>
                  <input type="email" value={editedUser.email}
                    onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                    className="input-field"
                    required />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Avatar URL (optional)</label>
                  <input type="url" value={editedUser.avatar}
                    onChange={(e) => setEditedUser({ ...editedUser, avatar: e.target.value })}
                    className="input-field"
                    placeholder="Or use the upload button above" />
                </div>
                <div className="pt-2">
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>About Me (Bio)</label>
                  <textarea
                    value={bioDraft}
                    onChange={(e) => setBioDraft(e.target.value)}
                    className="input-field min-h-[120px] resize-y"
                    placeholder="Share your story, favorite reads, and media interests..."
                  />
                  <button
                    type="button"
                    onClick={handleGenerateSummary}
                    disabled={isGeneratingSummary || !bioDraft.trim()}
                    className={`mt-3 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-button font-medium transition-all ${
                      isGeneratingSummary || !bioDraft.trim()
                        ? 'bg-beige-300 text-beige-700 cursor-not-allowed'
                        : 'bg-gradient-to-r from-primary-700 to-accent-700 text-white hover:from-primary-800 hover:to-accent-800 shadow-softer'
                    }`}
                  >
                    {isGeneratingSummary ? (
                      <>
                        <Loader size={18} className="animate-spin" />
                        Generating Summary...
                      </>
                    ) : (
                      <>
                        <Sparkles size={18} />
                        Generate Profile Summary
                      </>
                    )}
                  </button>
                  <p className={`mt-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {aiFeaturesEnabled
                      ? 'Optional AI summary is enabled for this build when backend functions are available.'
                      : 'Static demo mode is active. Summary generation stays local until optional backend functions are enabled.'}
                  </p>
                  {summaryDraft && (
                    <div className={`mt-4 p-4 rounded-[22px] ${darkMode ? 'bg-primary-900/30 border border-primary-700' : 'bg-primary-50 border border-primary-200'}`}>
                      <h4 className={`font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-primary-300' : 'text-primary-800'}`}>
                        <Sparkles size={16} />
                        {bioSummaryMode === 'api' ? 'AI Summary Preview' : 'Profile Summary Preview'}
                      </h4>
                      <p className={`${darkMode ? 'text-primary-200' : 'text-primary-700'}`}>{summaryDraft}</p>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                  <button type="button" onClick={handleCloseEdit}
                    className={`flex-1 px-6 py-3 ${darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'} rounded-lg font-medium transition-all`}>
                    Cancel
                  </button>
                  <button type="submit"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-700 to-accent-700 text-white rounded-button font-medium hover:from-primary-800 hover:to-accent-800 transition-all shadow-softer">
                    <Save size={18} />
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="page-shell p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <motion.div whileHover={{ scale: 1.05 }} className="relative">
            <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full ring-4 ring-primary-500" />
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-primary-700 to-accent-700 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {user.readingStreak}
            </div>
          </motion.div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="mb-2 text-3xl font-bold sm:text-4xl">{user.name}</h1>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>{user.email}</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <Calendar size={18} />
                <span>Joined {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
          <button onClick={handleOpenEdit} className="btn-primary w-full md:w-auto">
            Edit Profile
          </button>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.05 }} className="card p-6">
              <div className={`w-12 h-12 rounded-card bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-softer`}>
                <Icon className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        {user.aboutMe ? (
          <div className="space-y-4">
            <div>
              <h3 className={`font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Bio</h3>
              <p className={`whitespace-pre-line ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{user.aboutMe}</p>
            </div>
            {user.aiSummary && (
              <div className={`p-4 rounded-[22px] ${darkMode ? 'bg-primary-900/30 border border-primary-700' : 'bg-primary-50 border border-primary-200'}`}>
                <h3 className={`font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-primary-300' : 'text-primary-800'}`}>
                  <Sparkles size={18} />
                  {user.aiSummarySource === 'api' ? 'AI Summary of Interests' : 'Profile Summary'}
                </h3>
                <p className={`${darkMode ? 'text-primary-200' : 'text-primary-700'}`}>{user.aiSummary}</p>
                {user.aiSummarySource !== 'api' && (
                  <p className={`mt-2 text-xs ${darkMode ? 'text-primary-200' : 'text-primary-700'}`}>
                    Saved in static demo mode without calling an external API.
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} italic`}>
            No bio added yet. Click "Edit Profile" to share more about yourself.
          </p>
        )}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-6">Reading Insights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Total Books in Library</div>
            <div className="text-3xl font-bold text-primary-600">{myBooks.length}</div>
          </div>
          <div>
            <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Average Rating of Favorites</div>
            <div className="text-3xl font-bold text-yellow-500">★ {avgRating}</div>
          </div>
          <div>
            <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Completion Rate</div>
            <div className="text-3xl font-bold text-green-500">
              {myBooks.length > 0 ? Math.round((readBooks.length / myBooks.length) * 100) : 0}%
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-6">Achievements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div key={index} whileHover={{ scale: achievement.earned ? 1.05 : 1 }}
                className={`p-6 rounded-xl border-2 transition-all ${
                  achievement.earned
                    ? `bg-gradient-to-br ${achievement.color} ${achievement.textClass || 'text-white'} border-transparent shadow-lg`
                    : darkMode ? 'bg-gray-700 text-gray-500 border-gray-600' : 'bg-gray-100 text-gray-400 border-gray-300'
                }`}>
                <Icon size={32} className={`mb-3 ${achievement.earned ? achievement.iconClass || 'text-white' : ''}`} />
                <h3 className="font-bold mb-1">{achievement.title}</h3>
                <p className={`text-sm ${achievement.earned ? achievement.descriptionClass || 'text-white/90' : darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{achievement.description}</p>
                {achievement.earned && <div className={`mt-3 text-xs font-semibold ${achievement.unlockedClass || ''}`}>✓ UNLOCKED</div>}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {readBooks.slice(0, 5).map((bookId, index) => {
            const book = popularBooks.find(b => b.id === bookId)
            if (!book) return null
            return (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}
                className={`flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 ${darkMode ? 'bg-gray-700' : 'bg-beige-50/95'} rounded-[22px]`}>
                <BookOpen className="text-primary-600" size={24} />
                <div className="flex-1">
                  <div className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>{book.title}</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>by {book.author}</div>
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} sm:text-right`}>Completed</div>
              </motion.div>
            )
          })}
          {readBooks.length === 0 && (
            <div className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'} py-8`}>
              No reading activity yet. Start reading to see your history!
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default ProfilePage
