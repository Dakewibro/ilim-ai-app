export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { bio } = req.body || {}

  if (!bio || typeof bio !== 'string' || bio.trim().length === 0) {
    return res.status(400).json({ error: 'Bio text is required' })
  }

  const OPENAI_API_KEY = process.env.OPENAI_API_KEY?.trim()

  if (!OPENAI_API_KEY) {
    console.warn('OPENAI_API_KEY not configured. Returning fallback summary.')
    return res.status(200).json({
      summary: 'AI summary is unavailable right now. Please try again later.',
    })
  }

  try {
    const systemPrompt = `You are an empathetic literary guide who crafts concise, upbeat summaries of readers' interests in books and media. Highlight their reading tastes, favorite storytelling formats, and any media that shapes their perspective. Keep it friendly, vivid, and 2-3 sentences.`

    const userPrompt = `Bio to analyze:\n${bio}\n\nWrite a short summary focused on their interests in books and media.`

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 220,
      }),
    })

    if (!response.ok) {
      const errorDetails = await response.json().catch(() => null)
      console.error('OpenAI API error while summarizing bio:', errorDetails)
      return res.status(500).json({
        summary: 'Unable to generate AI summary at this time.',
      })
    }

    const data = await response.json()
    const summary = data?.choices?.[0]?.message?.content?.trim()

    if (!summary) {
      console.error('OpenAI returned empty summary for bio.')
      return res.status(500).json({
        summary: 'Unable to generate AI summary at this time.',
      })
    }

    return res.status(200).json({ summary })
  } catch (error) {
    console.error('Unexpected error generating bio summary:', error)
    return res.status(500).json({
      summary: 'Unable to generate AI summary at this time.',
    })
  }
}




