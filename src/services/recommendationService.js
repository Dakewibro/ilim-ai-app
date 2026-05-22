const API_ENDPOINT = '/api/recommendations'
export const OPTIONAL_AI_ENABLED = import.meta.env.VITE_ENABLE_OPTIONAL_AI === 'true'

const generatePlaceholderCover = (genre) => {
  const coverMap = {
    'Science Fiction': 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=400&h=600&fit=crop',
    Fantasy: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop',
    Mystery: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
    Thriller: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop',
    Romance: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&h=600&fit=crop',
    'Non-Fiction': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    Biography: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop',
    'Self-Help': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    Psychology: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    Philosophy: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=600&fit=crop',
    History: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400&h=600&fit=crop',
    Science: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&h=600&fit=crop',
    'Literary Fiction': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    Dystopian: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    Translated: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop',
    default: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop',
  }

  return coverMap[genre] || coverMap.default
}

const normalizeRecommendation = (recommendation, type, index) => {
  const id = `${type}-${Date.now()}-${index}`

  return {
    id,
    type,
    book: {
      id,
      title: recommendation.title,
      author: recommendation.author,
      cover: recommendation.coverUrl || generatePlaceholderCover(recommendation.genre?.[0] || 'default'),
      rating: recommendation.rating,
      description: recommendation.description,
      genre: recommendation.genre || ['Fiction'],
      pages: recommendation.pages,
      hasFile: false,
      popular: type === 'popular',
      publishYear: recommendation.publishYear,
      isbn: recommendation.isbn,
    },
    matchScore: recommendation.matchScore,
    reasoning: recommendation.reasoning,
  }
}

const fetchRecommendationsByType = async (userInterests, type) => {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userInterests, type }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Failed to fetch ${type} recommendations: ${errorText}`)
    }

    const data = await response.json()

    if (data?.fallback) {
      return []
    }

    if (!Array.isArray(data?.recommendations)) {
      console.warn(`Unexpected ${type} recommendation format`, data)
      return []
    }

    return data.recommendations.map((rec, index) => normalizeRecommendation(rec, type, index))
  } catch (error) {
    console.error(error)
    return []
  }
}

export const generateAIRecommendations = async (userInterests) => {
  try {
    if (!OPTIONAL_AI_ENABLED) {
      return []
    }

    const results = await Promise.allSettled([
      fetchRecommendationsByType(userInterests, 'niche'),
      fetchRecommendationsByType(userInterests, 'popular'),
    ])

    const combined = results.reduce((acc, result) => {
      if (result.status === 'fulfilled' && Array.isArray(result.value)) {
        acc.push(...result.value)
      }
      return acc
    }, [])

    return combined
  } catch (error) {
    console.error('Error generating AI recommendations:', error)
    return []
  }
}

export default generateAIRecommendations
