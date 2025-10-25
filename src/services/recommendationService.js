// Recommendation Service - Calls Secure Backend API
// Frontend service that communicates with Vercel serverless functions
// API key is safely stored on the backend, never exposed to users

export const generateAIRecommendations = async (userInterests) => {
  try {
    // Make TWO parallel API calls to our secure backend
    const [nichePicks, popularPicks] = await Promise.all([
      generateRecommendationsFromBackend(userInterests, 'niche'),
      generateRecommendationsFromBackend(userInterests, 'popular')
    ])

    // Combine and return all recommendations (4 niche + 2 popular)
    return [...nichePicks, ...popularPicks]
  } catch (error) {
    console.error('Error generating AI recommendations:', error)
    return null // Fallback to mock data
  }
}

// Call our secure Vercel backend API
async function generateRecommendationsFromBackend(userInterests, type) {
  try {
    const response = await fetch('/api/recommendations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userInterests, type })
    })

    if (!response.ok) {
      console.error(`Backend API error: ${response.status}`)
      return []
    }

    const data = await response.json()
    
    // Check if backend returned fallback signal (no API key configured)
    if (data.fallback) {
      console.log('Backend has no API key configured, using mock data')
      return []
    }

    // Transform the recommendations from backend to app format
    return transformRecommendations(data.recommendations, type)
  } catch (error) {
    console.error('Error calling backend:', error)
    return []
  }
}

// Transform backend recommendations to app format
function transformRecommendations(recs, type) {
  if (!recs || !Array.isArray(recs)) {
    return []
  }

  return recs.map((rec, index) => ({
    id: Date.now() + index + (type === 'popular' ? 1000 : 0),
    type: type, // 'niche' or 'popular'
    book: {
      id: Date.now() + index + (type === 'popular' ? 1000 : 0),
      title: rec.title,
      author: rec.author,
      cover: rec.coverUrl || generatePlaceholderCover(rec.genre?.[0] || 'default'),
      rating: rec.rating,
      description: rec.description,
      genre: rec.genre || ['Fiction'],
      pages: rec.pages,
      hasFile: false,
      popular: type === 'popular',
      publishYear: rec.publishYear,
      isbn: rec.isbn
    },
    matchScore: rec.matchScore,
    reasoning: rec.reasoning
  }))
}

// Generate placeholder cover images based on genre
function generatePlaceholderCover(genre) {
  const coverMap = {
    'Science Fiction': 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=400&h=600&fit=crop',
    'Fantasy': 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop',
    'Mystery': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
    'Thriller': 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop',
    'Romance': 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&h=600&fit=crop',
    'Non-Fiction': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    'Biography': 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop',
    'Self-Help': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    'Psychology': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    'Philosophy': 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=600&fit=crop',
    'History': 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400&h=600&fit=crop',
    'Science': 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&h=600&fit=crop',
    'Literary Fiction': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    'Dystopian': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    'Translated': 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop',
    'default': 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop'
  }
  return coverMap[genre] || coverMap['default']
}
