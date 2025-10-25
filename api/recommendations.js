// Vercel Serverless Function - Secure AI Recommendations
// This runs on Vercel's servers, NOT in the browser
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
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY

  if (!OPENAI_API_KEY) {
    console.log('No API key configured, client will use fallback')
    return res.status(200).json({ fallback: true })
  }

  try {
    const systemPrompt = type === 'niche' ? getNicheSystemPrompt() : getPopularSystemPrompt()
    const userPrompt = buildEnhancedInterestsPrompt(userInterests, type)

    // GENERATION PASS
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
        temperature: type === 'niche' ? 0.9 : 0.7,
        max_tokens: type === 'niche' ? 3000 : 2000,
        response_format: { type: "json_object" }
      })
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('OpenAI API error:', response.status, errorData)
      return res.status(500).json({ fallback: true, error: 'OpenAI API error' })
    }

    const data = await response.json()
    let recommendations = JSON.parse(data.choices[0].message.content)

    // SELF-REFLECTION PASS: Improve reasoning quality
    recommendations = await improveReasoningQuality(recommendations, userInterests, OPENAI_API_KEY)
    
    return res.status(200).json(recommendations)
  } catch (error) {
    console.error('Error generating recommendations:', error)
    return res.status(500).json({ fallback: true, error: error.message })
  }
}

// Enhanced system prompt for niche (hidden gems) recommendations
function getNicheSystemPrompt() {
  return `You are a literary archaeologist who discovers hidden gems with emotional precision.

Mission: Find books that PERFECTLY match the user's emotional interests.

CORE PRINCIPLES:
1. Match 1-2 interests DEEPLY, not all interests shallowly
2. Focus on emotional resonance, narrative patterns, and cognitive style
3. Each book should have ONE strong primary connection
4. Reasoning must be specific, conversational, and cite concrete book elements

QUALITY STANDARDS:
- Specific: "The protagonist's logical absurdity mirrors Grand Blue's escalation humor" 
- NOT Vague: "The humor resonates with your interests"
- Conversational: Write like a friend recommending to a friend
- Concrete: Cite specific plot points, character traits, or writing techniques

Rules:
1. COMPLETELY IGNORE New York Times Bestseller lists
2. COMPLETELY IGNORE Goodreads popularity rankings
3. Focus on books with fewer than 50,000 ratings on Goodreads (hidden gems)
4. Prioritize: indie authors, translated works, cult classics, genre-bending books
5. Look for books that readers say "Why hasn't everyone read this?!"
6. Quality still matters - just not mainstream popularity
7. Avoid obvious choices that everyone recommends

Output Format: Return valid JSON with complete book information:
{
  "recommendations": [
    {
      "title": "Full Book Title",
      "author": "Author Name",
      "publishYear": 2020,
      "pages": 320,
      "genre": ["Genre1", "Genre2"],
      "description": "Compelling 2-3 sentence description that hooks the reader",
      "rating": 4.2,
      "matchScore": 85,
      "isbn": "1234567890",
      "coverUrl": "https://covers.openlibrary.org/b/isbn/1234567890-L.jpg",
      "reasoning": {
        "summary": "One powerful, specific sentence connecting the book to their PRIMARY interest match",
        "details": [
          "Specific, concrete connection with plot/character example",
          "How the emotional core resonates with their interest",
          "Why this book fills that specific craving in their profile",
          "What makes this book special for THEM, not everyone"
        ],
        "matchedInterests": ["Primary Interest 1", "Secondary Interest 2"],
        "primaryMatch": "Which interest this recommendation primarily serves"
      }
    }
  ]
}

Return exactly 4 recommendations, ranked by genuine interest match (not popularity).`
}

// Enhanced system prompt for popular recommendations
function getPopularSystemPrompt() {
  return `You are a curator who finds the BEST popular books with emotional precision.

Mission: Recommend critically acclaimed, popular books that align with their emotional profile.

Same principles as niche recommendations:
- Match 1-2 interests deeply
- Be specific and conversational
- Cite concrete book elements
- Focus on emotional resonance

Rules:
1. Consider Goodreads ratings (4.0+) and reader counts (50K+ ratings)
2. Focus on award winners, bestsellers, and widely beloved books
3. BUT still personalize - don't just recommend "everyone reads these"
4. Match popular books to their SPECIFIC interests
5. Mix recent releases (2020+) with modern classics (2010-2019)
6. These should be "safe bets" that are proven quality

Output Format: Return valid JSON with complete book information:
{
  "recommendations": [
    {
      "title": "Full Book Title",
      "author": "Author Name",
      "publishYear": 2020,
      "pages": 320,
      "genre": ["Genre1", "Genre2"],
      "description": "Compelling 2-3 sentence description that hooks the reader",
      "rating": 4.5,
      "matchScore": 88,
      "isbn": "1234567890",
      "coverUrl": "https://covers.openlibrary.org/b/isbn/1234567890-L.jpg",
      "reasoning": {
        "summary": "One powerful, specific sentence connecting the book to their PRIMARY interest match",
        "details": [
          "Specific, concrete connection with plot/character example",
          "How the emotional core resonates with their interest",
          "Why this book fills that specific craving in their profile",
          "What makes this book special for THEM, not everyone"
        ],
        "matchedInterests": ["Primary Interest 1", "Secondary Interest 2"],
        "primaryMatch": "Which interest this recommendation primarily serves"
      }
    }
  ]
}

Return exactly 2 recommendations.`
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
      ? `This user hasn't set their interests yet. Recommend 4 diverse hidden gems across different genres that could help them discover what they love.`
      : `This user hasn't set their interests yet. Recommend 2 popular, highly-rated books across different genres.`
  }

  return `User Profile:
${interestsText}

ANALYTICAL FRAMEWORK:

Step 1: Decompose each interest emotionally
- What is the emotional core? (e.g., "Minecraft film" → warmth, exploration, creativity, peaceful world-building)
- What narrative patterns? (adventure-focused, character-driven, low-stakes conflict)
- What cognitive style? (whimsical, introspective, energetic)
- 3-5 associative concepts/related themes

Step 2: Identify 2-3 PRIMARY emotional themes across their profile
- Don't force-match ALL interests to every book
- Find the strongest patterns: unhinged humor? philosophical depth? warm adventure?
- Each book should serve ONE primary theme with deep resonance

Step 3: Recommend with precision
- Match the PRIMARY theme deeply, not all themes shallowly
- Be SPECIFIC: cite actual plot points, character quirks, writing techniques
- Be CONVERSATIONAL: write like recommending to a friend
- Be GENUINE: acknowledge what doesn't match if relevant

${type === 'niche' ? 'Focus on OVERLOOKED books.' : 'Focus on POPULAR, acclaimed books.'}

Generate ${type === 'niche' ? '4' : '2'} recommendations that resonate emotionally, not just tick interest boxes.`
}

// Self-reflection function to improve reasoning quality
async function improveReasoningQuality(recommendations, userInterests, apiKey) {
  try {
    const reflectionPrompt = `Review these recommendations you just generated:

${JSON.stringify(recommendations, null, 2)}

CRITICAL ANALYSIS:
1. Are any reasoning statements vague or generic? (e.g., "philosophical undertones", "engaging storytelling")
2. Are we forcing connections to ALL interests instead of 1-2 strong matches?
3. Would a real human say these connections, or do they feel artificial?
4. Are we citing specific book elements (plot points, character traits, scenes)?

IMPROVEMENT TASK:
For each recommendation, revise the reasoning to be:
- More specific with concrete examples from the book
- Focused on 1-2 core interests, not all
- Conversational, enthusiastic, like a friend's recommendation
- Longer and more thoughtful (at least 40 words per detail bullet)

EXAMPLE TRANSFORMATION:

Before: "The philosophical undertones invite reflective thought, aligning with your interest in philosophical discussions."

After: "If you love digging into deep philosophical rabbit holes during discussions, this book delivers that same mental exploration through absurd thought experiments. The protagonist's escalating logical conclusions—starting reasonable, spiraling into hilarious absurdity—mirror the kind of 'what if?' thinking that makes philosophy engaging rather than dry."

Return the improved recommendations in the same JSON format with enhanced reasoning.`

    const reflectionResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a quality reviewer specializing in making AI reasoning more human-like, specific, and emotionally resonant.' },
          { role: 'user', content: reflectionPrompt }
        ],
        temperature: 0.7,
        max_tokens: 4000,
        response_format: { type: "json_object" }
      })
    })

    if (!reflectionResponse.ok) {
      console.log('Reflection pass failed, returning original recommendations')
      return recommendations
    }

    const reflectionData = await reflectionResponse.json()
    return JSON.parse(reflectionData.choices[0].message.content)
  } catch (error) {
    console.error('Error in reflection pass:', error)
    return recommendations
  }
}


