import React, { createContext, useContext, useState, useEffect } from 'react'
import { mockBooks, mockRecommendations, mockReviews, mockForumPosts, demoRecommendationBooks } from '../data/mockData'
import { generateAIRecommendations, OPTIONAL_AI_ENABLED } from '../services/recommendationService'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  // Load user data from localStorage or use default
  const defaultUser = {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    avatar: 'https://i.pravatar.cc/150?img=12',
    joinDate: '2024-01-15',
    booksRead: 23,
    readingStreak: 12,
    aboutMe: '',
    aiSummary: '',
    aiSummarySource: '',
  }

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('ilim_user')
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser)
        return { ...defaultUser, ...parsed }
      } catch (error) {
        console.error('Failed to parse saved user from localStorage:', error)
      }
    }
    return defaultUser
  })

  const [darkMode, setDarkMode] = useState(false)
  const [userVotes, setUserVotes] = useState({}) // Track which posts user voted on

  const [interests, setInterests] = useState({
    films: [],
    anime: [],
    games: [],
    socialMedia: [],
    hobbies: [],
    genres: [],
    miscellaneous: [],
  })

  const [recommendations, setRecommendations] = useState(mockRecommendations)
  const [favoriteBooks, setFavoriteBooks] = useState([])
  const [myBooks, setMyBooks] = useState([])
  const [readBooks, setReadBooks] = useState([])
  const [popularBooks, setPopularBooks] = useState([...mockBooks, ...demoRecommendationBooks])
  const [reviews, setReviews] = useState(mockReviews)
  const [forumPosts, setForumPosts] = useState(mockForumPosts)
  const [readingTime, setReadingTime] = useState({})
  const [recommendationFeedback, setRecommendationFeedback] = useState({})
  const [isUsingMockData, setIsUsingMockData] = useState(true)
  const [bioSummaryMode, setBioSummaryMode] = useState(OPTIONAL_AI_ENABLED ? 'idle' : 'local')

  // Save user data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ilim_user', JSON.stringify(user))
  }, [user])

  // Add book to favorites
  const toggleFavorite = (bookId) => {
    setFavoriteBooks(prev => 
      prev.includes(bookId) 
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    )
  }

  // Add book to my books list
  const addToMyBooks = (bookId) => {
    if (!myBooks.includes(bookId)) {
      setMyBooks(prev => [...prev, bookId])
    }
  }

  // Mark book as read
  const markAsRead = (bookId) => {
    if (!readBooks.includes(bookId)) {
      setReadBooks(prev => [...prev, bookId])
    }
  }

  // Update reading time
  const updateReadingTime = (bookId, seconds) => {
    setReadingTime(prev => ({
      ...prev,
      [bookId]: (prev[bookId] || 0) + seconds
    }))
  }

  // Add forum post
  const addForumPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
      author: user.name,
      avatar: user.avatar,
      date: new Date().toISOString(),
      useful: 0,
      notUseful: 0,
      replies: 0,
      aboutMe: user.aboutMe || '',
      aiSummary: user.aiSummary || '',
    }
    setForumPosts(prev => [newPost, ...prev])
  }

  // Vote on forum post (can vote once or remove vote by clicking again)
  const voteOnPost = (postId, voteType) => {
    const existingVote = userVotes[postId]
    
    // If already voted the same way, remove the vote (unchoose)
    if (existingVote === voteType) {
      setForumPosts(prev => prev.map(post => {
        if (post.id === postId) {
          let newUseful = post.useful
          let newNotUseful = post.notUseful
          
          // Remove the vote
          if (voteType === 'useful') newUseful--
          if (voteType === 'notUseful') newNotUseful--
          
          return {
            ...post,
            useful: newUseful,
            notUseful: newNotUseful,
          }
        }
        return post
      }))
      
      // Remove vote from userVotes
      setUserVotes(prev => {
        const newVotes = { ...prev }
        delete newVotes[postId]
        return newVotes
      })
      return
    }
    
    setForumPosts(prev => prev.map(post => {
      if (post.id === postId) {
        let newUseful = post.useful
        let newNotUseful = post.notUseful
        
        // Remove previous vote if exists
        if (existingVote === 'useful') newUseful--
        if (existingVote === 'notUseful') newNotUseful--
        
        // Add new vote
        if (voteType === 'useful') newUseful++
        if (voteType === 'notUseful') newNotUseful++
        
        return {
          ...post,
          useful: newUseful,
          notUseful: newNotUseful,
        }
      }
      return post
    }))
    
    setUserVotes(prev => ({ ...prev, [postId]: voteType }))
  }

  // Add reply to forum post
  const addReplyToPost = (postId, replyContent) => {
    setForumPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const newReply = {
          id: Date.now(),
          author: user.name,
          avatar: user.avatar,
          content: replyContent,
          date: new Date().toISOString(),
        }
        return {
          ...post,
          replies: post.replies + 1,
          replyList: [...(post.replyList || []), newReply]
        }
      }
      return post
    }))
  }

  // Generate recommendations based on interests (AI-powered with fallback)
  const generateRecommendations = async () => {
    try {
      if (!OPTIONAL_AI_ENABLED) {
        setRecommendations(mockRecommendations)
        setIsUsingMockData(true)
        return
      }

      // Try AI recommendations first (from OpenAI's knowledge base)
      const aiRecs = await generateAIRecommendations(interests)
      
      // Fallback to mock if AI fails or no API key
      if (aiRecs && aiRecs.length > 0) {
        setRecommendations(aiRecs)
        setIsUsingMockData(false)
      } else {
        // Original behavior - use mock data
        setRecommendations(mockRecommendations)
        setIsUsingMockData(true)
      }
    } catch (error) {
      console.error('Error generating recommendations:', error)
      // Fallback to mock data on error
      setRecommendations(mockRecommendations)
      setIsUsingMockData(true)
    }
  }

  // Save user feedback on recommendations
  const saveRecommendationFeedback = (recommendationId, isHelpful) => {
    setRecommendationFeedback(prev => ({
      ...prev,
      [recommendationId]: isHelpful
    }))
    
    // In a real app, you would send this to your backend
    console.log(`Feedback saved: Recommendation ${recommendationId} was ${isHelpful ? 'helpful' : 'not helpful'}`)
  }

  const buildLocalBioSummary = (aboutMeText) => {
    const cleaned = aboutMeText.trim().replace(/\s+/g, ' ')
    if (!cleaned) {
      return ''
    }

    if (cleaned.length <= 180) {
      return `Reader profile: ${cleaned}`
    }

    return `Reader profile: ${cleaned.slice(0, 177).trimEnd()}...`
  }

  const generateBioSummary = async (aboutMeText) => {
    if (!OPTIONAL_AI_ENABLED) {
      setBioSummaryMode('local')
      return buildLocalBioSummary(aboutMeText)
    }

    try {
      const response = await fetch('/api/bio-summary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bio: aboutMeText }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate summary')
      }

      const data = await response.json()
      setBioSummaryMode('api')
      return data.summary
    } catch (error) {
      console.error('Error generating bio summary:', error)
      setBioSummaryMode('local')
      return buildLocalBioSummary(aboutMeText) || 'Unable to generate a profile summary at this time.'
    }
  }

  const getUserProfile = (userIdOrName) => {
    if (!userIdOrName) return null

    if (user.name === userIdOrName || user.email === userIdOrName) {
      return user
    }

    const post = forumPosts.find(p => p.author === userIdOrName)
    if (post) {
      return {
        name: post.author,
        avatar: post.avatar,
        email: 'hidden',
        aboutMe: post.aboutMe || '',
        aiSummary: post.aiSummary || '',
        aiSummarySource: post.aiSummarySource || '',
      }
    }

    return null
  }

  const value = {
    user,
    setUser,
    interests,
    setInterests,
    recommendations,
    generateRecommendations,
    favoriteBooks,
    toggleFavorite,
    myBooks,
    addToMyBooks,
    readBooks,
    markAsRead,
    popularBooks,
    reviews,
    forumPosts,
    addForumPost,
    voteOnPost,
    addReplyToPost,
    userVotes,
    readingTime,
    updateReadingTime,
    darkMode,
    setDarkMode,
    recommendationFeedback,
    saveRecommendationFeedback,
    isUsingMockData,
    aiFeaturesEnabled: OPTIONAL_AI_ENABLED,
    generateBioSummary,
    bioSummaryMode,
    getUserProfile,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
