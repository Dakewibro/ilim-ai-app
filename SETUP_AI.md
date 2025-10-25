# 🚀 Quick Setup: AI-Powered Recommendations

## Get Started in 3 Minutes!

### Step 1: Get Your OpenAI API Key (2 minutes)

1. Go to **https://platform.openai.com/**
2. Click "Sign Up" or "Log In"
3. Navigate to **API Keys** section (left sidebar)
4. Click **"Create new secret key"**
5. Copy the key (starts with `sk-...`)

**Important**: You won't be able to see the key again, so copy it now!

### Step 2: Configure the Platform (30 seconds)

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and paste your API key:
   ```
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

### Step 3: Restart the Server (30 seconds)

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## ✅ You're Done!

Now when users:
1. Go to **"My Interests"** page
2. Select their favorite films, games, books, etc.
3. Click **"Save & Get Recommendations"**
4. They'll see **AI-powered recommendations** with:
   - 4 unique "Hidden Gems"
   - 2 popular bestsellers
   - Detailed reasoning for each match

## 💰 Cost

Using GPT-4o-mini (default):
- **~$0.01 per user** who generates recommendations
- **$1 for 100 users** 
- Very affordable!

## 🔄 Automatic Fallback

**Don't have an API key yet?** No problem!
- The platform automatically uses mock recommendations
- Everything works normally
- Add the API key later when ready

## 📊 What Gets Recommended?

The AI searches through its **entire knowledge base** of books (millions of titles) to find:

**Hidden Gems (4 books)**
- Overlooked masterpieces
- Indie authors
- Translated works
- Cult classics
- Books with <50K ratings

**Popular Picks (2 books)**
- Award winners
- Bestsellers (4.0+ rating)
- Highly-rated books
- Modern classics
- Books with 50K+ ratings

All personalized to the user's specific interests!

## 🎯 Example Recommendation

**User Interests:**
- Films: Interstellar, The Martian
- Games: Kerbal Space Program
- Hobbies: Astronomy

**AI Might Recommend:**
1. "The Three-Body Problem" by Liu Cixin (Hidden Gem, 85% match)
2. "Contact" by Carl Sagan (Hidden Gem, 92% match)
3. "Seveneves" by Neal Stephenson (Hidden Gem, 88% match)
4. "The Martian Chronicles" by Ray Bradbury (Hidden Gem, 83% match)
5. "Astrophysics for People in a Hurry" by Neil deGrasse Tyson (Popular, 90% match)
6. "A Brief History of Time" by Stephen Hawking (Popular, 87% match)

Each with detailed reasoning explaining the connections!

## 🔍 User Feedback

Every recommendation includes feedback buttons:
- **👍 "Yes, helpful!"**
- **👎 "Not really"**

This data is saved and can be used to improve recommendations over time.

## 🛟 Troubleshooting

### "No API key found" warning in console
→ Add your key to `.env` file

### "API error 401"
→ Check if your API key is correct

### "API error 429"  
→ Rate limit hit, wait a moment and try again

### Still seeing mock recommendations
→ Make sure you restarted the dev server after adding the key

## 📚 More Details

See **AI_RECOMMENDATIONS_GUIDE.md** for:
- Advanced customization
- Cost optimization
- Security best practices
- Future enhancements

---

**That's it! Your recommendation system is now powered by AI! 🤖✨**


