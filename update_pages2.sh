#!/bin/bash

# BookReaderPage - Reading with timer
cat > src/pages/BookReaderPage.jsx << 'EOF'
import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowLeft, BookOpen, Clock, ZoomIn, ZoomOut } from 'lucide-react'

const BookReaderPage = () => {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { popularBooks, markAsRead, readingTime, updateReadingTime } = useApp()
  const [fontSize, setFontSize] = useState(18)
  const [currentPage, setCurrentPage] = useState(1)
  const startTimeRef = useRef(Date.now())
  const intervalRef = useRef(null)
  const book = popularBooks.find(b => b.id === parseInt(bookId))

  useEffect(() => {
    if (!book) return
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
  const bookContent = `This is a demo reading experience for "${book.title}" by ${book.author}.
    
In a real application, this would display the actual book content with proper pagination.

The reading timer is actively tracking your reading time. Try leaving this page open for a few seconds!

Features demonstrated:
• Real-time reading timer
• Adjustable font size
• Page tracking  
• Mark as read functionality

${book.description}

This beta feature showcases how users can read books directly within the platform, with their reading progress automatically tracked.`

  return (
    <div className="min-h-screen bg-amber-50">
      <motion.div initial={{ y: -100 }} animate={{ y: 0 }} className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => { markAsRead(book.id); navigate('/popular') }}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-lg">
              <Clock size={18} />
              <span className="font-medium">{formatTime(totalReadingTime)}</span>
            </div>
            <div className="text-gray-600 font-medium">Page {currentPage} of {book.pages}</div>
            <div className="flex items-center gap-2">
              <button onClick={() => setFontSize(Math.max(12, fontSize - 2))}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Decrease font size">
                <ZoomOut size={20} />
              </button>
              <span className="text-sm text-gray-600 w-12 text-center">{fontSize}px</span>
              <button onClick={() => setFontSize(Math.min(32, fontSize + 2))}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Increase font size">
                <ZoomIn size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="max-w-4xl mx-auto px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-12">
          <div className="mb-8 pb-8 border-b">
            <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
            <p className="text-xl text-gray-600">by {book.author}</p>
          </div>
          <div style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }} className="text-gray-800 whitespace-pre-line">
            {bookContent}
          </div>
          <div className="mt-12 pt-8 border-t flex justify-between">
            <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1}
              className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              Previous Page
            </button>
            <button onClick={() => setCurrentPage(Math.min(book.pages, currentPage + 1))} disabled={currentPage === book.pages}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              Next Page
            </button>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}
        className="fixed bottom-8 right-8 px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-full font-bold shadow-lg">
        <div className="flex items-center gap-2">
          <BookOpen size={18} />
          BETA READER
        </div>
      </motion.div>
    </div>
  )
}

export default BookReaderPage
EOF

echo "✓ BookReaderPage created"

