import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { interestCategories } from '../data/mockData'
import { Film, Tv, Gamepad2, Share2, Heart, BookType, Save, Sparkles, Plus, X, Zap, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const InterestsPage = () => {
  const { interests, setInterests, generateRecommendations, darkMode } = useApp()
  const [localInterests, setLocalInterests] = useState(interests)
  const [customInputs, setCustomInputs] = useState({
    films: '', anime: '', games: '', socialMedia: '', hobbies: '', genres: '', miscellaneous: ''
  })
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false)
  const [savedState, setSavedState] = useState(() => {
    // Check if interests were previously saved
    const savedInterests = localStorage.getItem('ilim_saved_interests')
    return savedInterests === JSON.stringify(interests)
  })
  const [isSaving, setIsSaving] = useState(false)
  const navigate = useNavigate()

  const categories = [
    { key: 'films', label: 'Films & Movies', icon: Film, color: 'from-accent-700 to-lavender-700' },
    { key: 'anime', label: 'Anime & Manga', icon: Tv, color: 'from-primary-700 to-lavender-800', iconColor: 'text-white' },
    { key: 'games', label: 'Video Games', icon: Gamepad2, color: 'from-sky-700 to-beige-700' },
    { key: 'socialMedia', label: 'Social Media Content', icon: Share2, color: 'from-sky-700 to-primary-700', iconColor: 'text-white' },
    { key: 'hobbies', label: 'Hobbies & Activities', icon: Heart, color: 'from-primary-700 to-accent-700' },
    { key: 'genres', label: 'Book Genres', icon: BookType, color: 'from-accent-700 to-sky-700', iconColor: 'text-white' },
    { key: 'miscellaneous', label: 'Miscellaneous Vibes', icon: Zap, color: 'from-beige-800 to-cafeEscuro' },
  ]

  const toggleInterest = (category, item) => {
    setLocalInterests(prev => ({
      ...prev,
      [category]: prev[category].includes(item) ? prev[category].filter(i => i !== item) : [...prev[category], item]
    }))
    setSavedState(false) // Reset saved state when interests change
  }

  const addCustomInterest = (category) => {
    const customValue = customInputs[category].trim()
    if (customValue && !localInterests[category].includes(customValue)) {
      setLocalInterests(prev => ({
        ...prev,
        [category]: [...prev[category], customValue]
      }))
      setCustomInputs(prev => ({ ...prev, [category]: '' }))
      setSavedState(false) // Reset saved state when interests change
    }
  }

  const removeCustomInterest = (category, item) => {
    setLocalInterests(prev => ({
      ...prev,
      [category]: prev[category].filter(i => i !== item)
    }))
    setSavedState(false) // Reset saved state when interests change
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    // Simulate save delay for animation
    await new Promise(resolve => setTimeout(resolve, 800))
    
    setInterests(localInterests)
    
    // Save to localStorage for persistence
    localStorage.setItem('ilim_saved_interests', JSON.stringify(localInterests))
    
    setIsSaving(false)
    setSavedState(true)
  }

  const handleGetRecommendations = async () => {
    setIsLoadingRecommendations(true)
    setInterests(localInterests)
    await generateRecommendations()
    setIsLoadingRecommendations(false)
    navigate('/recommendations')
  }

  const totalSelected = Object.values(localInterests).reduce((sum, arr) => sum + arr.length, 0)

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="page-shell text-center">
        <div className="flex justify-center mb-4">
          <div className="icon-well gradient-bg text-white">
            <Sparkles className="text-white" size={32} />
          </div>
        </div>
        <h1 className="mb-4 text-3xl font-semibold dark:text-white sm:text-4xl">Tell Us What You Love</h1>
        <p className="mx-auto max-w-2xl text-base text-cafeEscuro/70 dark:text-gray-300 sm:text-xl">
          Select your interests across different categories. We'll use this to recommend books that match your taste.
        </p>
        {totalSelected > 0 && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-primary-100/90 dark:bg-primary-900 text-primary-800 dark:text-primary-300 rounded-full font-medium">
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
              transition={{ delay: categoryIndex * 0.1 }} className="card p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                    <Icon className={category.iconColor || 'text-white'} size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold dark:text-white sm:text-2xl">{category.label}</h2>
                    {selectedCount > 0 && <p className="text-sm text-gray-600 dark:text-gray-400">{selectedCount} selected</p>}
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
                        isSelected ? `bg-gradient-to-r ${category.color} text-white shadow-soft` : 'bg-white/75 dark:bg-gray-700 text-cafeEscuro dark:text-gray-300 hover:bg-white dark:hover:bg-gray-600'
                      }`}>
                      {item}
                    </motion.button>
                  )
                })}
                {/* Show custom interests with remove button */}
                {localInterests[category.key]?.filter(item => !interestCategories[category.key].includes(item)).map((item, index) => (
                  <motion.div key={`custom-${index}`} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gradient-to-r ${category.color} text-white shadow-soft`}>
                    <span>{item}</span>
                    <button onClick={() => removeCustomInterest(category.key, item)} className="hover:bg-white/20 rounded-full p-1">
                      <X size={14} />
                    </button>
                  </motion.div>
                ))}
              </div>
              {/* Add custom interest input */}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  placeholder={`Add your own ${category.label.toLowerCase()}...`}
                  value={customInputs[category.key]}
                  onChange={(e) => setCustomInputs(prev => ({ ...prev, [category.key]: e.target.value }))}
                  onKeyPress={(e) => e.key === 'Enter' && addCustomInterest(category.key)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
                <button
                  onClick={() => addCustomInterest(category.key)}
                  disabled={!customInputs[category.key].trim()}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all sm:justify-start ${
                    customInputs[category.key].trim() 
                      ? `bg-gradient-to-r ${category.color} text-white hover:shadow-lg` 
                      : 'bg-beige-200 dark:bg-gray-600 text-beige-700 dark:text-gray-500 cursor-not-allowed'
                  }`}>
                  <Plus size={18} />
                  Add
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sticky bottom-4 flex justify-center px-2 sm:bottom-8 sm:px-0">
        <div className="flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:gap-4">
        <button onClick={handleSave} disabled={totalSelected === 0 || isSaving}
          className={`flex w-full items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-base font-bold shadow-2xl transition-all duration-300 transform hover:scale-105 sm:w-auto sm:px-8 sm:py-4 sm:text-lg ${
            savedState 
              ? 'bg-olive-600 dark:bg-olive-700 text-white hover:bg-olive-700 dark:hover:bg-olive-600'
              : totalSelected === 0 || isSaving
                ? 'bg-beige-300 dark:bg-gray-700 text-beige-700 dark:text-gray-400 cursor-not-allowed'
                : 'bg-white/90 dark:bg-gray-800 text-cafeEscuro dark:text-white hover:bg-white dark:hover:bg-gray-700 hover:shadow-3xl'
          }`}>
          {isSaving ? (
            <>
              <div className="animate-spin">
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              Saving...
            </>
          ) : savedState ? (
            <>
              <CheckCircle size={24} />
              Saved!
            </>
          ) : (
            <>
              <Save size={24} />
              Save Interests
            </>
          )}
        </button>
        <button onClick={handleGetRecommendations} disabled={totalSelected === 0 || isLoadingRecommendations}
          className={`flex w-full items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-base font-bold shadow-2xl transition-all duration-300 transform hover:scale-105 sm:w-auto sm:px-8 sm:py-4 sm:text-lg ${
            totalSelected === 0 || isLoadingRecommendations ? 'bg-beige-300 dark:bg-gray-700 text-beige-700 dark:text-gray-400 cursor-not-allowed' : 'bg-primary-700 text-white hover:bg-primary-800 hover:shadow-3xl'
          }`}>
          {isLoadingRecommendations ? (
            <>
              <div className="animate-spin">
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              Processing...
            </>
          ) : (
            <>
              <Sparkles size={24} />
              Get Recommendations
            </>
          )}
        </button>
        </div>
      </motion.div>
    </div>
  )
}

export default InterestsPage
