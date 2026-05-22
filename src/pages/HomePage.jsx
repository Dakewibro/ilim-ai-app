import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { BookOpen, Star, TrendingUp, MessageSquare, ArrowRight, Sparkles, Library } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BookCard from '../components/BookCard'

const HomePage = () => {
  const { popularBooks, recommendations, user } = useApp()
  const heroRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      if (heroRef.current && statsRef.current && statsRef.current.children.length > 0) {
        const tl = gsap.timeline()
        tl.from(heroRef.current, { opacity: 0, y: 50, duration: 1, ease: 'power3.out' })
          .from(statsRef.current.children, { opacity: 0, y: 30, stagger: 0.2, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      }
    }, 50)
    
    return () => clearTimeout(timer)
  }, [])

  const features = [
    { icon: Star, title: "Personalized Recommendations", description: "Get book suggestions based on your unique interests", link: "/recommendations", gradient: "from-primary-800 to-accent-800" },
    { icon: TrendingUp, title: "Popular Books", description: "Discover trending books from Goodreads", link: "/popular", gradient: "from-sky-800 to-olive-800" },
    { icon: BookOpen, title: "Read Online", description: "Access our library with reading tracker", link: "/popular", gradient: "from-sky-700 to-beige-700" },
    { icon: MessageSquare, title: "Discussion Forum", description: "Join conversations with fellow readers", link: "/forum", gradient: "from-accent-700 to-primary-700" }
  ]

  const heroWidgets = [
    {
      icon: Sparkles,
      eyebrow: 'Discovery mode',
      title: 'Guided recommendations',
      description: 'Separate hidden gems from popular favorites so discovery feels curated instead of cluttered.',
      tint: 'from-primary-700/96 via-accent-700/92 to-lavender-700/88',
      iconBg: 'bg-cafeEscuro/22 border border-white/24',
    },
    {
      icon: Library,
      eyebrow: 'Reading flow',
      title: 'Profile, library, forum',
      description: 'Keep the product useful after the first recommendation with saved books, reading activity, and discussion.',
      tint: 'from-mint-700/94 via-sky-700/90 to-primary-700/92',
      iconBg: 'bg-cafeEscuro/22 border border-white/24',
    },
  ]

  return (
    <div className="space-y-12">
      <motion.section ref={heroRef} className="page-shell relative overflow-hidden p-6 sm:p-8 md:p-12 lg:p-14" style={{ opacity: 1 }}>
        <div className="pointer-events-none absolute inset-0 gradient-bg opacity-90" />
        <div className="pointer-events-none absolute -right-12 top-8 h-56 w-56 rounded-full bg-white/20 blur-3xl animate-float-slower" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-accent-200/40 blur-3xl animate-float-slow" />
        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center" style={{ opacity: 1 }}>
          <div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
              <Sparkles className="text-white" size={16} />
              <span>Welcome back, {user.name}!</span>
            </motion.div>
            <h1 className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl" style={{ opacity: 1 }}>
              Discover books that
              <span className="block text-white/90">feel right for you</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl" style={{ opacity: 1 }}>
              Ilim turns reading discovery into a calmer, more personal experience by connecting your tastes, moods, and media interests to books worth spending time with.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link to="/interests" className="btn-secondary w-full bg-white text-cafeEscuro hover:bg-calcarioCream sm:w-auto">
                Set Your Interests
              </Link>
              <Link to="/recommendations" className="inline-flex w-full items-center justify-center gap-2 rounded-button border border-white/40 bg-transparent px-8 py-3 font-medium text-white hover:bg-white/15 sm:w-auto">
                View Recommendations
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {heroWidgets.map((widget) => {
              const Icon = widget.icon

              return (
                <div
                  key={widget.title}
                  className={`flex min-h-[200px] flex-col justify-center rounded-card border border-white/30 bg-gradient-to-br ${widget.tint} p-5 text-white shadow-softer backdrop-blur-md sm:min-h-[224px] sm:p-6`}
                >
                  <div className={`mx-auto mb-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-card ${widget.iconBg} shadow-softer backdrop-blur-sm`}>
                    <Icon size={30} className="text-white" />
                  </div>
                  <div className="mx-auto flex max-w-[18rem] flex-col items-center text-center">
                    <div className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/72">
                      {widget.eyebrow}
                    </div>
                    <h3 className="text-[1.28rem] font-semibold leading-[1.28] tracking-[-0.01em] text-white">
                      {widget.title}
                    </h3>
                  </div>
                  <p className="mx-auto mt-4 max-w-[18rem] text-center text-[0.96rem] leading-7 text-white/84">
                    {widget.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </motion.section>

      <div ref={statsRef} className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        <motion.div whileHover={{ scale: 1.03 }} className="card p-6 text-center">
          <div className="text-3xl font-semibold text-primary-700 mb-2">{user.booksRead}</div>
          <div className="text-sm text-cafeEscuro/65">Books Read</div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} className="card p-6 text-center">
          <div className="text-3xl font-semibold text-accent-700 mb-2">{user.readingStreak}</div>
          <div className="text-sm text-cafeEscuro/65">Day Streak</div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} className="card p-6 text-center">
          <div className="text-3xl font-semibold text-olive-700 mb-2">{recommendations.length}</div>
          <div className="text-sm text-cafeEscuro/65">Recommendations</div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} className="card p-6 text-center">
          <div className="text-3xl font-semibold text-primary-600 mb-2">{popularBooks.filter(b => b.hasFile).length}</div>
          <div className="text-sm text-cafeEscuro/65">Books Available</div>
        </motion.div>
      </div>

      <div>
        <div className="mb-6">
          <div className="section-chip mb-3">
            <Sparkles size={14} className="text-primary-600" />
            <span>Product highlights</span>
          </div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Explore the experience</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ y: -6 }}>
                <Link to={feature.link}>
                  <div className="card p-6 h-full">
                    <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-card bg-gradient-to-br ${feature.gradient} text-white shadow-softer`}>
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-cafeEscuro/68 text-sm leading-relaxed mb-4">{feature.description}</p>
                    <div className="flex items-center text-primary-700 font-medium text-sm">
                      Explore <ArrowRight size={16} className="ml-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-semibold sm:text-3xl">Trending Now</h2>
          <Link to="/popular" className="text-primary-700 font-medium flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularBooks.slice(0, 4).map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>

      {recommendations.length > 0 && (
        <div>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-semibold sm:text-3xl">Recommended For You</h2>
            <Link to="/recommendations" className="text-primary-700 font-medium flex items-center gap-2 hover:gap-3 transition-all">
              View All <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.slice(0, 3).map((rec) => (
              <BookCard key={rec.id} book={rec.book} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage
