# Ilim Platform

**Ilim Platform** is a product-focused reading discovery experience designed to make finding the next meaningful book feel welcoming, visual, and personal instead of overwhelming.

Built as a web application, the project combines a landing-page mindset with a richer multi-page product flow: users can set interests, explore curated recommendations, browse popular titles, save books, track reading, edit a profile, and join lightweight community discussion.

## Product framing

This project was designed to answer a simple product question:

**How can a book platform turn recommendation discovery into a guided, emotionally engaging experience instead of a crowded catalog?**

The solution was to shape the interface like a design product, not just a database of books:

- A bold hero section introduces the value proposition immediately: discover your next favorite book through personal taste.
- Interest selection gives users a clearer input path, reducing the friction of “I don’t know where to start.”
- Recommendation views turn results into narrative matches, showing not only *what* to read but *why* it fits.
- Social and profile spaces extend the experience beyond discovery, making the platform feel like a reading identity system rather than a one-time search tool.

## Design intent

The platform is built to create a few specific kinds of impact:

- **Reduce decision fatigue** by guiding users from interest selection to personalized reading suggestions.
- **Increase emotional relevance** by presenting recommendations as taste-based matches rather than generic lists.
- **Create trust through clarity** using strong sectioning, visible stats, readable cards, and predictable navigation.
- **Make the product feel alive** through motion, gradients, feature highlights, and a polished landing-page style first impression.
- **Support retention** with profile editing, saved reading activity, recommendation feedback, and forum interaction.

## What the experience includes

### 1. Home / landing experience

The homepage functions like a product landing page inside the app:

- A large hero banner introduces the product promise.
- Animated stat cards reinforce momentum and reading progress.
- Feature blocks quickly explain the platform’s main value areas.
- Trending and recommended sections create immediate content depth.

This structure helps the interface feel marketable and product-ready, while still being useful as an actual dashboard after login.

### 2. Personalized recommendation flow

Users can select preferences across areas like:

- films and movies
- anime and manga
- games
- social media interests
- hobbies
- book genres

That information drives a recommendation experience designed to feel curated instead of random. The recommendation page separates “hidden gems” from “popular picks,” creating contrast between discovery and familiarity while explaining the reasoning behind each suggestion.

### 3. Reading and browsing surfaces

The platform also includes:

- a popular books page
- a book reader experience with reading-time tracking
- a personal library / “My Books” area
- reviews and expert commentary
- a discussion forum
- a user profile with bio and generated summary support

Together, these pages turn the project into a lightweight ecosystem around reading, not just a single recommendation screen.

## Design solutions behind the UI

This project uses several design decisions to shape user perception and behavior:

- **Gradient-led visual identity** to make the product feel modern, energetic, and less academic than traditional book platforms.
- **Card-based content blocks** to organize dense information into approachable units.
- **Motion and staggered entrance effects** to create a sense of polish and progression.
- **Persistent horizontal navigation** to keep the app easy to scan across multiple sections.
- **Profile and forum features** to humanize the experience and encourage a sense of ownership.

In portfolio language, the product aim can be described like this:

> Designed and built a reading discovery platform that helps users navigate book choice more confidently through interest-based recommendation flows, visually structured browsing, and a landing-page-style interface that makes the product feel approachable, aspirational, and easy to explore.

## Built with

- **React**
- **Vite**
- **React Router**
- **Tailwind CSS**
- **Framer Motion**
- **GSAP**
- **Lucide React**

## Technical behavior

The repository is currently prepared for a **static-first Netlify deployment**.

Default behavior in the shipped build:

- recommendations use bundled demo/mock data
- profile summaries can be generated locally
- no OpenAI key is required
- no `/api/*` backend is required

This keeps the project deployable, reviewable, and presentation-ready even without a live external service.

## Optional AI enhancement path

The repo still contains optional server-side handlers in `api/recommendations.js` and `api/bio-summary.js`.

If you want to enable AI-backed behavior later:

1. Deploy compatible backend/serverless functions for `/api/recommendations` and `/api/bio-summary`
2. Set the server-side environment variable `OPENAI_API_KEY`
3. Set `VITE_ENABLE_OPTIONAL_AI=true` for the frontend build

Without those pieces, the app intentionally remains in static demo mode.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Deploy the generated `dist/` folder to Netlify.

## Project value summary

This project is strongest when described as a **designed digital product** rather than only a frontend exercise:

- it frames reading discovery as a guided experience
- it blends product marketing structure with functional in-app flows
- it uses UI design to make recommendation logic feel more personal and trustworthy
- it demonstrates both visual direction and frontend implementation in one cohesive piece
