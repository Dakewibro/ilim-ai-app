import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import InterestsPage from './pages/InterestsPage'
import RecommendationsPage from './pages/RecommendationsPage'
import PopularBooksPage from './pages/PopularBooksPage'
import BookReaderPage from './pages/BookReaderPage'
import ProfilePage from './pages/ProfilePage'
import ForumPage from './pages/ForumPage'
import ReviewsPage from './pages/ReviewsPage'
import MyBooksPage from './pages/MyBooksPage'

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/interests" element={<InterestsPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/popular" element={<PopularBooksPage />} />
            <Route path="/reader/:bookId" element={<BookReaderPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/forum" element={<ForumPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/my-books" element={<MyBooksPage />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  )
}

export default App
