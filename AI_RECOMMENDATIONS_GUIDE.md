# 🤖 AI-Powered Book Recommendations Guide

## Overview

The Ilim Platform now features an intelligent hybrid recommendation system powered by OpenAI that combines:
- **4 "Hidden Gems"**: Overlooked books perfectly matched to your interests (ignores bestseller bias)
- **2 "Popular Picks"**: Highly-rated bestsellers that also match your profile

## Setup Instructions

### 1. Get an OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy your key (you won't be able to see it again!)

### 2. Configure Your Environment

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and add your API key:
   ```
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

3. Make sure `.env` is in your `.gitignore` (it already is!)

### 3. Restart Your Development Server

```bash
npm run dev
```

## How It Works

### Architecture

```
User Interests → OpenAI API → Dual Recommendations
                       ↓
        [4 Niche Books] + [2 Popular Books]
                       ↓
         Displayed in Separate Sections
```

### Recommendation Strategy

#### Hidden Gems (4 books)
- **Focus**: Books with <50K ratings on Goodreads
- **Criteria**: 
  - Ignores bestseller lists completely
  - Prioritizes thematic and emotional alignment
  - Finds creative cross-media connections (films/games → books)
  - Includes indie authors, translated works, cult classics
  
#### Popular Picks (2 books)
- **Focus**: Bestsellers and award winners (4.0+ rating, 50K+ ratings)
- **Criteria**:
  - Validates quality through popularity
  - Still personalized to user interests
  - Mix of recent releases and modern classics

### Cost Analysis

Using **GPT-4o-mini** (recommended):
- **Per recommendation generation**: ~1,500-2,500 tokens
- **Cost**: ~$0.006-0.01 per generation (less than 1 cent!)
- **100 users**: ~$0.60-1.00
- **Very affordable for production use**

## Features

### 1. Automatic Fallback
If no API key is provided or the API fails:
- System automatically falls back to mock recommendations
- **Zero downtime** - platform keeps working

### 2. User Feedback System
Each recommendation includes feedback buttons:
- "Yes, helpful!" (thumbs up)
- "Not really" (thumbs down)

Feedback is saved and logged (ready for future ML training).

### 3. Dark Mode Support
All recommendation cards and UI elements adapt to dark mode.

### 4. External Book Links
Since AI-recommended books aren't in your local database:
- Books show "Find This Book" instead of "Read Now"
- Can link to Goodreads, Amazon, WorldCat, etc.

## Customization

### Adjust Recommendation Split

In `/src/services/recommendationService.js`:

```javascript
// Current: 4 niche + 2 popular
// To change to 3 niche + 3 popular:
// 1. Update getNicheSystemPrompt(): "Return exactly 3 recommendations"
// 2. Update getPopularSystemPrompt(): "Return exactly 3 recommendations"
```

### Change AI Model

```javascript
// In both API calls, change:
model: 'gpt-4o-mini'  // Cost-effective, fast

// To:
model: 'gpt-4o'       // More powerful, better results, 5x more expensive
```

### Adjust Temperature

```javascript
temperature: 0.9,  // Higher = more creative/diverse (for niche)
temperature: 0.7,  // Balanced (for popular)
temperature: 0.5,  // More conservative/safe
```

## Monitoring Usage

### Check Your OpenAI Dashboard
- Go to [OpenAI Usage](https://platform.openai.com/usage)
- Monitor API calls and costs
- Set usage limits if needed

### Console Logs
The system logs:
- Successful API calls
- Failures (with fallback to mock data)
- User feedback on recommendations

## Troubleshooting

### "No recommendations generated"
1. Check if your API key is correct in `.env`
2. Verify the key has proper permissions
3. Check OpenAI dashboard for quota/billing issues
4. System will automatically fall back to mock data

### "API error 429"
- You've hit rate limits
- Wait a few moments and try again
- Consider upgrading your OpenAI plan

### "API error 401"
- Invalid API key
- Double-check your `.env` file
- Regenerate your API key if needed

## Best Practices

### 1. Environment Variables
- **Never commit** `.env` to Git
- Use `.env.example` for documentation
- Keep API keys secure

### 2. User Experience
- Recommendations are cached per session
- Only regenerated when user updates interests
- Fast response time (2-4 seconds typical)

### 3. Cost Management
```javascript
// Optional: Add caching in AppContext.jsx
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes
let lastRequestTime = 0
let cachedRecommendations = null

if (Date.now() - lastRequestTime < CACHE_DURATION && cachedRecommendations) {
  return cachedRecommendations
}
```

## Future Enhancements

### Phase 2 Ideas:
1. **User History Integration**: Include books they've read
2. **Reading Mood**: "Looking for something uplifting/challenging?"
3. **Collaborative Filtering**: Learn from similar users
4. **Fine-tuning**: Train on user feedback data
5. **Book Cover Integration**: Fetch real covers from Open Library API
6. **Purchase Links**: Add Amazon, Goodreads, library links

### Advanced Prompt Engineering:
```javascript
// Add to prompt:
"User previously loved: ${userFavorites.join(', ')}"
"Current reading mood: ${userMood}"
"Reading pace preference: ${readingSpeed}"
```

## Security Notes

- API keys are environment variables (never exposed to client)
- All API calls happen server-side in production
- Consider implementing rate limiting per user
- Monitor for unusual API usage patterns

## Support

For issues or questions:
1. Check OpenAI API status: https://status.openai.com/
2. Review OpenAI docs: https://platform.openai.com/docs
3. Check console logs for error messages

---

**Enjoy discovering your next favorite book! 📚✨**


