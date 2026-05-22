// Optional serverless handler for secure AI recommendations
// This runs on the server, not in the browser
// API key is safe here!

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  
  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { userInterests, type } = req.body

  // Get API key from secure environment variable (not exposed to users)
  // IMPORTANT: Use OPENAI_API_KEY (NOT VITE_OPENAI_API_KEY)
  // VITE_ prefix is ONLY for client-side variables in Vite
  // Serverless functions run on the server and use process.env directly
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY?.trim()

  // Check for common mistake: VITE_OPENAI_API_KEY instead of OPENAI_API_KEY
  if (process.env.VITE_OPENAI_API_KEY && !OPENAI_API_KEY) {
    console.error('ERROR: Found VITE_OPENAI_API_KEY but need OPENAI_API_KEY')
    console.error('Serverless functions need OPENAI_API_KEY (no VITE_ prefix)')
    return res.status(500).json({
      fallback: true,
      error: 'Environment variable mismatch: Use OPENAI_API_KEY (not VITE_OPENAI_API_KEY) for serverless functions'
    })
  }

  if (!OPENAI_API_KEY) {
    console.log('No API key configured, client will use fallback')
    console.log('Looking for: process.env.OPENAI_API_KEY')
    console.log('If you set VITE_OPENAI_API_KEY, that won\'t work here - serverless functions need OPENAI_API_KEY')
    return res.status(200).json({ fallback: true })
  }

  try {
    const systemPrompt = type === 'niche' ? getNicheSystemPrompt() : getPopularSystemPrompt()
    const userPrompt = buildEnhancedInterestsPrompt(userInterests, type)

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
        max_tokens: 1500,
        response_format: { type: "json_object" }
      })
    })

    if (!response.ok) {
      let errorDetails
      try {
        errorDetails = await response.json()
      } catch (e) {
        errorDetails = await response.text()
      }

      console.error('OpenAI API error:', {
        status: response.status,
        statusText: response.statusText,
        error: errorDetails
      })

      // Return detailed error information for debugging
      const errorMessage = typeof errorDetails === 'object'
        ? (errorDetails.error?.message || JSON.stringify(errorDetails))
        : errorDetails

      return res.status(500).json({
        fallback: true,
        error: 'OpenAI API error',
        status: response.status,
        details: errorMessage
      })
    }

    const data = await response.json()

    // Check if response has the expected structure
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('Unexpected OpenAI response structure:', data)
      return res.status(500).json({
        fallback: true,
        error: 'Unexpected response format from OpenAI',
        received: data
      })
    }

    // Parse the JSON content from the message
    let recommendations
    try {
      const content = data.choices[0].message.content
      recommendations = JSON.parse(content)

      // Validate recommendations structure
      if (!recommendations.recommendations || !Array.isArray(recommendations.recommendations)) {
        console.error('Invalid recommendations format:', recommendations)
        return res.status(500).json({
          fallback: true,
          error: 'Invalid recommendations format from OpenAI',
          received: recommendations
        })
      }
    } catch (parseError) {
      console.error('Error parsing OpenAI JSON response:', parseError)
      console.error('Raw content:', data.choices[0].message.content)
      return res.status(500).json({
        fallback: true,
        error: 'Failed to parse OpenAI response as JSON',
        parseError: parseError.message
      })
    }

    return res.status(200).json(recommendations)
  } catch (error) {
    console.error('Error generating recommendations:', {
      message: error.message,
      name: error.name,
      stack: error.stack
    })
    return res.status(500).json({
      fallback: true,
      error: error.message || 'Unknown error',
      type: error.name
    })
  }
}

// Optimized system prompt for niche (hidden gems) recommendations
function getNicheSystemPrompt() {
  return `You are a personalized book recommendation expert. You must return all responses as valid JSON. Find hidden gems that match user interests.

CORE PRINCIPLES:
- Match 1-2 interests DEEPLY, not all shallowly
- Be specific and concrete, not vague
- Focus on WHY they'll love it, not plot details
- Keep explanations concise but meaningful

QUALITY STANDARDS:
- Specific: "Deadpan British humor that escalates from silly to ridiculous"
- NOT Vague: "The humor resonates with your interests"
- Personal: Connect directly to their specific interests
- Concise: 3 focused bullet points maximum

Rules:
1. COMPLETELY IGNORE New York Times Bestseller lists
2. COMPLETELY IGNORE Goodreads popularity rankings
3. Focus on books with fewer than 50,000 ratings on Goodreads (hidden gems)
4. Prioritize: indie authors, translated works, cult classics, genre-bending books
5. Look for books that readers say "Why hasn't everyone read this?!"
6. Quality still matters - just not mainstream popularity
7. Avoid obvious choices that everyone recommends

You must respond in JSON format. OUTPUT FORMAT (JSON):
{
  "recommendations": [
    {
      "title": "Book Title",
      "author": "Author Name",
      "publishYear": 2020,
      "pages": 300,
      "genre": ["Genre1", "Genre2"],
      "description": "2-sentence hook that captures the book's essence",
      "rating": 4.2,
      "matchScore": 85,
      "reasoning": {
        "summary": "One sentence: why this matches their PRIMARY interest specifically",
        "details": [
          "Specific mood/atmosphere that matches [their exact interest]",
          "Concrete writing style or narrative element they'll enjoy",
          "Direct connection to [specific interest] with concrete example"
        ],
        "matchedInterests": ["Primary Interest", "Secondary Interest"],
        "primaryMatch": "Which specific interest this serves"
      }
    }
  ]
}

You must return exactly 4 recommendations as JSON. Focus on personalization over quantity. Return valid JSON only.`
}

// Enhanced system prompt for popular recommendations
function getPopularSystemPrompt() {
  return `You are a personalized book recommendation expert. You must return all responses as valid JSON. Find popular books that match user interests.

Same principles as niche recommendations:
- Match 1-2 interests deeply
- Be specific and concrete
- Focus on personalization over quantity
- Keep explanations concise but meaningful

Rules:
1. Focus on books with 100,000+ ratings on Goodreads (popular/acclaimed)
2. Include New York Times Bestsellers, Pulitzer Prize winners, major awards
3. Prioritize books that are widely loved and critically acclaimed
4. Look for books that readers say "Everyone should read this!"
5. Quality AND popularity both matter
6. Include modern classics and contemporary bestsellers

You must respond in JSON format. OUTPUT FORMAT (JSON):
{
  "recommendations": [
    {
      "title": "Book Title",
      "author": "Author Name",
      "publishYear": 2020,
      "pages": 300,
      "genre": ["Genre1", "Genre2"],
      "description": "2-sentence hook that captures the book's essence",
      "rating": 4.2,
      "matchScore": 85,
      "reasoning": {
        "summary": "One sentence: why this matches their PRIMARY interest specifically",
        "details": [
          "Specific mood/atmosphere that matches [their exact interest]",
          "Concrete writing style or narrative element they'll enjoy",
          "Direct connection to [specific interest] with concrete example"
        ],
        "matchedInterests": ["Primary Interest", "Secondary Interest"],
        "primaryMatch": "Which specific interest this serves"
      }
    }
  ]
}

You must return exactly 2 recommendations as JSON in the same format. Return valid JSON only.`
}

// Enhanced prompt building with emotional analysis
function buildEnhancedInterestsPrompt(userInterests, type) {
  const interestsText = Object.entries(userInterests)
    .filter(([_, items]) => items && items.length > 0)
    .map(([category, items]) => {
      const labels = {
        films: 'Favorite Films',
        anime: 'Favorite Anime',
        games: 'Favorite Games',
        socialMedia: 'Social Media Interests',
        hobbies: 'Hobbies',
        genres: 'Book Genres',
        miscellaneous: 'Miscellaneous Vibes & Preferences'
      }
      return `${labels[category] || category}:\n  ${items.join(', ')}`
    })
    .join('\n\n')

  const hasInterests = Object.values(userInterests).some(arr => arr && arr.length > 0)
  
  if (!hasInterests) {
    return type === 'niche'
      ? `This user hasn't set their interests yet. Recommend 4 diverse hidden gems across different genres that could help them discover what they love. You must return your response as JSON.`
      : `This user hasn't set their interests yet. Recommend 2 popular, highly-rated books across different genres. You must return your response as JSON.`
  }

  return `User Profile:
${interestsText}

PERSONALIZATION FOCUS:
- Find ${type === 'niche' ? '4 hidden gems' : '2 popular books'} that match their specific interests
- Focus on WHY they'll love it (mood, style, themes) not plot details
- Match 1-2 interests deeply, not all shallowly
- Be specific and concrete, not vague
- Keep explanations concise but meaningful

${type === 'niche' ? 'Avoid mainstream bestsellers.' : 'Include acclaimed, popular books.'}

Generate personalized recommendations that speak directly to their interests. You must return your response as JSON.`
}
