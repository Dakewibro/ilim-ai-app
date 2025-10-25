# Ilim Platform - Book Recommendation App

## ✅ Setup Fixed!

All files have been recreated in the correct location: `/Users/Deaptheror/Ilim Platform/`

## Quick Start

```bash
cd "/Users/Deaptheror/Ilim Platform"
npm install
npm run dev
```

The app will open at http://localhost:5173

### 🤖 Enable AI Recommendations (Optional)

Want AI-powered book recommendations? See **[SETUP_AI.md](./SETUP_AI.md)** for a 3-minute setup guide.

**TL;DR:**
1. Get OpenAI API key from https://platform.openai.com/
2. `cp .env.example .env`
3. Add your key to `.env`
4. Restart server

**Without API key?** The platform still works great with built-in mock recommendations!

## What Was Fixed

1. ✅ Recreated `package.json` with all dependencies
2. ✅ Recreated all config files (vite, tailwind, postcss, eslint)
3. ✅ Recreated `src/` directory with all components
4. ✅ Fixed transparency issues in HomePage hero section:
   - Changed `text-white/90` to solid `text-white` 
   - Changed `bg-white/20` to `bg-white/90` on buttons
   - Added inline styles with `opacity: 1` to enforce visibility
   - Removed blurred background overlays

## Transparency Fix Details

The hero widget had these problems:
- Text was too transparent (`text-white/90`)
- Button background was barely visible (`bg-white/20`)
- Border was semi-transparent (`border-white/50`)

**Fixed by:**
- Using solid colors with inline styles
- `style={{ color: '#ffffff', opacity: 1 }}`
- `style={{ backgroundColor: '#ffffff', opacity: 1 }}`
- Updated `.gradient-bg` class to use solid gradient

## Features

- 🤖 **AI-Powered Recommendations** (NEW!)
  - 4 "Hidden Gems" (ignores bestseller bias)
  - 2 "Popular Picks" (validated quality)
  - Powered by OpenAI GPT-4o-mini
  - Personalized to user interests
- 📚 Interest-based book recommendations
- 🔥 Popular books browser
- 📖 Beta book reader (7 pages per book)
- ⏱️ Reading time tracker
- ❤️ Favorites system
- 💬 Discussion forum with voting
- 📝 Expert reviews
- 👤 User profile with stats
- 🌙 Full dark mode support

## Project Structure

```
/Users/Deaptheror/Ilim Platform/
├── package.json
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example              # API key template
├── .gitignore
├── SETUP_AI.md               # AI setup guide
├── AI_RECOMMENDATIONS_GUIDE.md  # Full AI documentation
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── components/
    │   ├── Layout.jsx
    │   └── BookCard.jsx
    ├── services/
    │   └── recommendationService.js  # NEW: AI recommendation engine
    ├── context/
    │   └── AppContext.jsx
    ├── data/
    │   └── mockData.js
    └── pages/
        ├── HomePage.jsx
        ├── InterestsPage.jsx
        ├── RecommendationsPage.jsx  # Updated with AI sections
        ├── PopularBooksPage.jsx
        ├── MyBooksPage.jsx
        ├── BookReaderPage.jsx
        ├── ProfilePage.jsx
        ├── ForumPage.jsx
        └── ReviewsPage.jsx
```

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion + GSAP
- React Router v6
- Lucide Icons

## If npm install fails

Make sure you're in the correct directory:
```bash
cd "/Users/Deaptheror/Ilim Platform"
```

Then try:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 🆕 What's New

### AI-Powered Hybrid Recommendations
- **Smart Recommendation Strategy**: 4 niche books + 2 popular books
- **Avoids Bestseller Bias**: Discovers hidden gems you've never heard of
- **Detailed Reasoning**: See exactly why each book matches your interests
- **User Feedback System**: Rate recommendations to help improve the system
- **Cost-Effective**: ~$0.01 per user using GPT-4o-mini
- **Automatic Fallback**: Works without API key using mock data

### Full Dark Mode
- All pages and components support dark mode
- Proper text contrast in both themes
- Smooth transitions between modes

### Enhanced Book Reader
- 7 demo pages per book with unique content
- Completion tracking (only marks as "read" at the end)
- Page progress indicators
- Dark mode support

### Improved Forum
- Vote buttons show visual feedback when clicked
- Can "unchoose" votes by clicking again
- Better dark mode styling

### Better Profile Editor
- Changes only saved when "Save" button is clicked
- Avatar file upload support (JPG, PNG, PDF)
- Live preview of avatar changes

---

**Ready to discover your next favorite book with AI! 🤖📚✨**
