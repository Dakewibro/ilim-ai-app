import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowLeft, BookOpen, Clock, ZoomIn, ZoomOut, CheckCircle } from 'lucide-react'

const BookReaderPage = () => {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { popularBooks, markAsRead, readingTime, updateReadingTime, readBooks, darkMode } = useApp()
  const [fontSize, setFontSize] = useState(18)
  const [currentPage, setCurrentPage] = useState(() => {
    // Load saved page from localStorage
    const savedPage = localStorage.getItem(`ilim_book_page_${bookId}`)
    return savedPage ? parseInt(savedPage) : 1
  })
  const [hasReachedEnd, setHasReachedEnd] = useState(false)
  const [showPageRestored, setShowPageRestored] = useState(false)
  const startTimeRef = useRef(Date.now())
  const intervalRef = useRef(null)
  const book = popularBooks.find(b => b.id === parseInt(bookId))

  useEffect(() => {
    if (!book) return
    
    // Show "Page restored" notification if page was loaded from localStorage
    const savedPage = localStorage.getItem(`ilim_book_page_${book.id}`)
    if (savedPage && parseInt(savedPage) > 1) {
      setShowPageRestored(true)
      setTimeout(() => setShowPageRestored(false), 3000)
    }
    
    startTimeRef.current = Date.now()
    intervalRef.current = setInterval(() => {
      const secondsElapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
      if (secondsElapsed > 0) {
        updateReadingTime(book.id, secondsElapsed)
        startTimeRef.current = Date.now()
      }
    }, 5000)
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        const secondsElapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
        if (secondsElapsed > 0) updateReadingTime(book.id, secondsElapsed)
      }
    }
  }, [book])

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Book not found</h2>
        <button onClick={() => navigate('/popular')} className="btn-primary">Back to Books</button>
      </div>
    )
  }

  if (!book.hasFile) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold mb-4">This book is not available for reading yet</h2>
        <p className="text-gray-600 mb-6">This feature is in beta. Only selected books are available.</p>
        <button onClick={() => navigate('/popular')} className="btn-primary">Back to Books</button>
      </div>
    )
  }

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hrs > 0) return `${hrs}h ${mins}m`
    if (mins > 0) return `${mins}m ${secs}s`
    return `${secs}s`
  }

  const totalReadingTime = readingTime[book.id] || 0
  const isBookCompleted = readBooks.includes(book.id)
  
  // Generate book content for multiple pages
  const generateBookContent = (pageNum) => {
    const pages = [
      // Page 1
      `[Page 1 for demonstration]

This is a demo reading experience for "${book.title}" by ${book.author}.

Welcome to the Ilim Platform Beta Reader! This is the first page of our demonstration content.

${book.description}

In this beta version, you can experience key features of our reading platform:
• Real-time reading timer that tracks your reading time
• Adjustable font size for comfortable reading
• Page tracking to save your progress
• Completion tracking - the book is only marked as "read" when you reach the final page

The reading timer is actively tracking your reading time. Try leaving this page open for a few seconds and watch the timer in the top bar!

Navigate through the pages using the buttons at the bottom. Each page contains unique demonstration content to show how the platform handles book navigation.`,

      // Page 2
      `[Page 2 for demonstration]

Continuing our journey through "${book.title}"...

On this second page, let's explore more about the reading experience on Ilim Platform.

The platform is designed with readers in mind. Every feature is crafted to enhance your reading experience while providing valuable insights into your reading habits.

Key Features You're Experiencing:
1. Seamless Page Navigation - Move effortlessly between pages
2. Progress Tracking - Your current page is always saved
3. Reading Analytics - See how much time you spend with each book
4. Customization Options - Adjust the font size to your preference

${book.genre.join(', ')} lovers will appreciate the thoughtful design of this platform. The interface stays out of your way, letting you focus on what matters most: the content.

Keep reading to explore more pages!`,

      // Page 3
      `[Page 3 for demonstration]

Welcome to page three of our demonstration!

"${book.title}" is rated ${book.rating}★ by our community, and for good reason. This ${book.pages}-page book has captured the hearts of readers worldwide.

About the Genre:
This book falls under: ${book.genre.join(', ')}

The Ilim Platform helps you discover books that match your interests. By tracking your reading patterns and preferences, we can recommend books you'll love.

Did you know? The platform tracks your reading streak, helping you build consistent reading habits. Every day you read contributes to your streak, motivating you to keep going.

Your reading journey is unique, and Ilim Platform is here to support it every step of the way.`,

      // Page 4
      `[Page 4 for demonstration]

We're now on page four - over halfway through this demonstration!

The Beta Reader feature is one of the most exciting additions to Ilim Platform. It allows you to:

• Read books directly in your browser
• Track your reading time automatically
• Adjust settings on the fly
• Mark books as completed only when you finish them

Published in ${book.publishYear}, "${book.title}" represents the quality content available on our platform. Whether you're reading on desktop or mobile, the experience is optimized for your comfort.

The reading timer in the top bar shows you exactly how much time you've invested in this book. This data helps you understand your reading patterns and set realistic reading goals.

Continue to the next page to learn more about community features!`,

      // Page 5
      `[Page 5 for demonstration]

Page five brings us closer to the end of our demonstration journey.

Community Engagement:
The Ilim Platform isn't just about reading - it's about connecting with other readers. Once you complete a book, you can:

• Join discussion forums about the book
• Share your thoughts and insights
• Read expert reviews
• Connect with readers who share your interests

By ${book.author}, this book has sparked countless discussions in our community. The Discussion Forum feature lets you engage with other readers who have experienced the same story.

Your Reading Profile:
As you read, the platform builds a comprehensive profile of your reading habits:
- Books completed
- Reading time
- Favorite genres
- Reading streaks
- Achievement badges

Keep reading to discover the final pages of this demonstration!`,

      // Page 6
      `[Page 6 for demonstration]

Welcome to page six - you're approaching the end!

Advanced Features:
The Ilim Platform includes several advanced features designed to enhance your reading experience:

1. Interest-Based Recommendations
   The platform learns from your reading history and interests to suggest books you'll love.

2. Reading Streaks & Achievements
   Build consistent reading habits and earn badges for your accomplishments.

3. Expert Reviews
   Access professional book reviews and critic assessments.

4. Personal Library
   Organize your books, track your progress, and manage your reading list.

"${book.title}" is just one example of the ${book.pages}-page books available on our platform. With ratings like ${book.rating}★, you can trust the quality of our content.

The next page is your last in this demonstration. Make sure to reach it to mark this book as completed!`,

      // Page 7 (Final Page)
      `[Page 7 for demonstration - FINAL PAGE]

Congratulations! You've reached the final page of the demonstration!

This is page 7, the last page of our Beta Reader demo. By reaching this page, you've experienced the complete reading flow on Ilim Platform.

What Happens Now:
✓ This book will be marked as "completed" in your reading history
✓ You can now participate in discussions about this book in the Forum
✓ Your reading time has been tracked and saved
✓ The book appears in your "Read Books" list on your profile

Your Reading Stats for This Session:
- Total Pages Read: 7
- Reading Time: Check the timer in the top bar!
- Book: "${book.title}" by ${book.author}
- Genre: ${book.genre.join(', ')}
- Rating: ${book.rating}★

Thank You for Testing the Beta Reader!
The Ilim Platform team hopes you enjoyed this demonstration. This feature is designed to provide a seamless, distraction-free reading experience while automatically tracking your progress and building your reading profile.

Feel free to explore other books with the Beta Reader feature. Keep building your reading streak and unlock more achievements!

Happy Reading! 📚`
    ]
    
    return pages[pageNum - 1] || pages[0]
  }

  const totalPages = 7 // Number of demonstration pages
  
  // Save current page to localStorage whenever it changes
  useEffect(() => {
    if (book && currentPage > 0) {
      localStorage.setItem(`ilim_book_page_${book.id}`, currentPage.toString())
    }
  }, [currentPage, book])
  
  useEffect(() => {
    // Check if user reached the last page
    if (currentPage === totalPages && !hasReachedEnd) {
      setHasReachedEnd(true)
      markAsRead(book.id)
    }
  }, [currentPage, totalPages, hasReachedEnd, book.id, markAsRead])

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-calcarioCream'}`}>
      <motion.div initial={{ y: -100 }} animate={{ y: 0 }} className={`${darkMode ? 'bg-gray-800' : 'bg-beige-50/96 border-b border-white/75 backdrop-blur-xl'} shadow-md sticky top-0 z-10`}>
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate('/popular')}
            className={`flex items-center gap-2 ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}>
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
          <div className="flex items-center gap-6">
            {isBookCompleted && (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 rounded-lg">
                <CheckCircle size={18} />
                <span className="font-medium">Completed</span>
              </div>
            )}
            <div className={`flex items-center gap-2 px-4 py-2 ${darkMode ? 'bg-primary-900/40 text-primary-400' : 'bg-primary-100 text-primary-700'} rounded-lg`}>
              <Clock size={18} />
              <span className="font-medium">{formatTime(totalReadingTime)}</span>
            </div>
            <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>Page {currentPage} of {totalPages}</div>
            <div className="flex items-center gap-2">
              <button onClick={() => setFontSize(Math.max(12, fontSize - 2))}
                className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-beige-100'} rounded-lg transition-colors`} title="Decrease font size">
                <ZoomOut size={20} />
              </button>
              <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} w-12 text-center`}>{fontSize}px</span>
              <button onClick={() => setFontSize(Math.min(32, fontSize + 2))}
                className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-beige-100'} rounded-lg transition-colors`} title="Increase font size">
                <ZoomIn size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="max-w-4xl mx-auto px-8 py-12">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-beige-50/96 border border-white/75 backdrop-blur-md'} rounded-[30px] shadow-lg p-12`}>
          <div className={`mb-8 pb-8 border-b ${darkMode ? 'border-gray-700' : ''}`}>
            <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
            <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>by {book.author}</p>
          </div>
          <div style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }} className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} whitespace-pre-line`}>
            {generateBookContent(currentPage)}
          </div>
          <div className={`mt-12 pt-8 border-t ${darkMode ? 'border-gray-700' : ''} flex justify-between items-center`}>
            <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1}
              className={`px-6 py-3 ${darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-beige-200 text-cafeEscuro hover:bg-beige-300'} rounded-button font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed`}>
              Previous Page
            </button>
            {currentPage === totalPages ? (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold">
                <CheckCircle size={20} />
                <span>Book Completed!</span>
              </div>
            ) : (
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {totalPages - currentPage} pages remaining
              </div>
            )}
            <button onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              {currentPage === totalPages ? 'Finished' : 'Next Page'}
            </button>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}
        className="fixed bottom-8 right-8 px-4 py-2 bg-gradient-to-r from-olive-700 to-primary-700 text-white rounded-full font-bold shadow-lg">
        <div className="flex items-center gap-2">
          <BookOpen size={18} />
          BETA READER
        </div>
      </motion.div>
      
      {/* Page Restored Notification */}
      <AnimatePresence>
        {showPageRestored && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-green-600 dark:bg-green-700 text-white rounded-lg shadow-lg z-50 flex items-center gap-2"
          >
            <CheckCircle size={20} />
            <span className="font-medium">Resumed from page {currentPage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BookReaderPage
