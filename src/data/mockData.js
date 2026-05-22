export const mockBooks = [
  {
    id: 1,
    title: "Project Hail Mary",
    author: "Andy Weir",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    rating: 4.8,
    description: "A lone astronaut must save the earth from disaster in this incredible new science-based thriller.",
    genre: ["Science Fiction", "Adventure"],
    pages: 476,
    hasFile: true,
    popular: true,
    publishYear: 2021,
  },
  {
    id: 2,
    title: "The Midnight Library",
    author: "Matt Haig",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    rating: 4.5,
    description: "Between life and death there is a library, and within that library, the shelves go on forever.",
    genre: ["Fiction", "Fantasy", "Philosophy"],
    pages: 304,
    hasFile: true,
    popular: true,
    publishYear: 2020,
  },
  {
    id: 3,
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    rating: 4.9,
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones",
    genre: ["Self-Help", "Psychology"],
    pages: 320,
    hasFile: true,
    popular: true,
    publishYear: 2018,
  },
  {
    id: 4,
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop",
    rating: 4.6,
    description: "A mysterious and moving tale about a girl who raises herself in the marshes.",
    genre: ["Fiction", "Mystery"],
    pages: 384,
    hasFile: true,
    popular: true,
    publishYear: 2018,
  },
  {
    id: 5,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    rating: 4.7,
    description: "A woman's act of violence against her husband and the therapist obsessed with uncovering her motive.",
    genre: ["Thriller", "Mystery", "Psychological"],
    pages: 336,
    hasFile: false,
    popular: true,
    publishYear: 2019,
  },
  {
    id: 6,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    cover: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop",
    rating: 4.8,
    description: "Timeless lessons on wealth, greed, and happiness",
    genre: ["Finance", "Psychology", "Self-Help"],
    pages: 256,
    hasFile: false,
    popular: true,
    publishYear: 2020,
  },
  {
    id: 7,
    title: "Educated",
    author: "Tara Westover",
    cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop",
    rating: 4.7,
    description: "A memoir about a young woman who leaves her survivalist family and goes on to earn a PhD.",
    genre: ["Memoir", "Biography", "Non-Fiction"],
    pages: 352,
    hasFile: false,
    popular: true,
    publishYear: 2018,
  },
  {
    id: 8,
    title: "Dune",
    author: "Frank Herbert",
    cover: "https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=400&h=600&fit=crop",
    rating: 4.9,
    description: "A stunning blend of adventure and mysticism, environmentalism and politics.",
    genre: ["Science Fiction", "Fantasy"],
    pages: 688,
    hasFile: false,
    popular: true,
    publishYear: 1965,
  },
]

// Demo Recommendation Books (for showcasing the recommendation system)
export const demoRecommendationBooks = [
  {
    id: 101,
    title: "The Memory Police",
    author: "Yōko Ogawa",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    rating: 4.1,
    description: "On an unnamed island, objects disappear and the memory police ensure they are forgotten. A haunting Orwellian tale about loss and resistance.",
    genre: ["Literary Fiction", "Dystopian", "Translated"],
    pages: 274,
    hasFile: false,
    popular: false,
    publishYear: 1994,
  },
  {
    id: 102,
    title: "Piranesi",
    author: "Susanna Clarke",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    rating: 4.2,
    description: "A mind-bending mystery set in an infinite house with endless halls filled with statues and ocean tides. Quietly profound and utterly unique.",
    genre: ["Fantasy", "Mystery", "Literary Fiction"],
    pages: 245,
    hasFile: false,
    popular: false,
    publishYear: 2020,
  },
  {
    id: 103,
    title: "The Left Hand of Darkness",
    author: "Ursula K. Le Guin",
    cover: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=400&h=600&fit=crop",
    rating: 4.3,
    description: "A groundbreaking exploration of gender and society on a frozen world. Science fiction that changed the genre forever.",
    genre: ["Science Fiction", "Philosophical", "Classic"],
    pages: 304,
    hasFile: false,
    popular: false,
    publishYear: 1969,
  },
]

export const mockRecommendations = [
  // HIDDEN GEMS SECTION (4 books - niche recommendations)
  {
    id: 1,
    type: 'niche',
    book: demoRecommendationBooks[0], // The Memory Police
    matchScore: 89,
    reasoning: {
      summary: "A haunting exploration of memory and identity that matches your love of philosophical narratives",
      details: [
        "Your interest in 'Inception' and mind-bending concepts aligns perfectly with this surreal narrative about disappearing memories",
        "The dystopian themes connect to your fascination with 'Black Mirror' and thought-provoking social media content",
        "Translated from Japanese, offering the unique perspective you enjoy in anime like 'Spirited Away'",
        "Literary fiction that rewards careful reading, perfect for someone who values journaling and reflection"
      ],
      matchedInterests: ["Films: Inception, Black Mirror", "Anime: Spirited Away", "Hobbies: Journaling"]
    }
  },
  {
    id: 2,
    type: 'niche',
    book: demoRecommendationBooks[1], // Piranesi
    matchScore: 91,
    reasoning: {
      summary: "A gorgeously mysterious puzzle-box novel for lovers of atmospheric exploration",
      details: [
        "The labyrinthine house appeals to your love of exploration games like 'The Witness' and 'Myst'",
        "Philosophical depth similar to 'The Midnight Library' but with a more intimate, meditative pace",
        "Features the slow revelation of truth you enjoy in mystery anime like 'Made in Abyss'",
        "A hidden gem with cult following - criminally underrated despite its brilliance"
      ],
      matchedInterests: ["Games: The Witness, Hollow Knight", "Anime: Made in Abyss", "Genres: Mystery, Fantasy"]
    }
  },
  {
    id: 3,
    type: 'niche',
    book: demoRecommendationBooks[2], // The Left Hand of Darkness
    matchScore: 87,
    reasoning: {
      summary: "Classic sci-fi that revolutionized the genre with philosophical depth and world-building",
      details: [
        "Your love of 'Dune' and 'Blade Runner 2049' suggests you appreciate thoughtful, literary science fiction",
        "Explores themes of identity and society that resonate with your interest in philosophy discussions",
        "Features the kind of immersive world-building you enjoy in fantasy games like 'The Witcher'",
        "Written by Ursula K. Le Guin, whose influence on modern sci-fi/fantasy is immeasurable yet often overlooked"
      ],
      matchedInterests: ["Films: Dune, Blade Runner 2049", "Social Media: Philosophy discussions", "Games: The Witcher 3"]
    }
  },
  {
    id: 4,
    type: 'niche',
    book: mockBooks[3], // Where the Crawdads Sing
    matchScore: 84,
    reasoning: {
      summary: "A beautiful blend of mystery, nature writing, and coming-of-age that feels like a warm hug",
      details: [
        "Your interest in hiking and bird watching makes this nature-focused narrative perfect for you",
        "Mystery elements appeal to your love of puzzle-solving and detective stories",
        "Emotional depth similar to 'The Shawshank Redemption' - a story about resilience and hope",
        "Often overlooked in literary circles despite being a masterfully crafted debut novel"
      ],
      matchedInterests: ["Hobbies: Hiking, Bird watching", "Films: The Shawshank Redemption", "Genres: Mystery"]
    }
  },
  
  // POPULAR PICKS SECTION (2 books - bestsellers matching interests)
  {
    id: 5,
    type: 'popular',
    book: mockBooks[0], // Project Hail Mary
    matchScore: 95,
    reasoning: {
      summary: "Perfect match for your love of science fiction and space exploration",
      details: [
        "Your interest in 'Interstellar' and 'The Martian' aligns perfectly with this hard science fiction novel",
        "Combines problem-solving elements similar to games like 'Kerbal Space Program' you enjoy",
        "Features witty humor and character development reminiscent of your favorite anime 'Cowboy Bebop'",
        "Award-winning bestseller with 500K+ ratings on Goodreads - validated by millions of readers"
      ],
      matchedInterests: ["Films: Interstellar, The Martian", "Games: Kerbal Space Program", "Anime: Cowboy Bebop"]
    }
  },
  {
    id: 6,
    type: 'popular',
    book: mockBooks[2], // Atomic Habits
    matchScore: 92,
    reasoning: {
      summary: "Perfect for your self-improvement journey and productivity interests",
      details: [
        "Aligns with productivity content you follow on social media platforms",
        "Scientific approach similar to your gaming strategy mindset and analytical thinking",
        "Practical frameworks that complement your journaling hobby perfectly",
        "Bestseller with 1M+ ratings (4.9 average) - one of the most impactful self-help books of the decade"
      ],
      matchedInterests: ["Social Media: Productivity content", "Hobbies: Journaling", "Games: Strategy games"]
    }
  },
]

export const mockReviews = [
  {
    id: 1,
    bookId: 1,
    bookTitle: "Project Hail Mary",
    reviewer: "Dr. Sarah Mitchell",
    reviewerType: "Book Critic",
    avatar: "https://i.pravatar.cc/150?img=45",
    rating: 5,
    date: "2024-10-15",
    title: "A Masterpiece of Hard Science Fiction",
    content: "Andy Weir has once again proven his mastery in blending rigorous scientific accuracy with compelling storytelling. Project Hail Mary is a tour de force that keeps you engaged from the first page to the last.",
    likes: 234,
    verified: true,
  },
  {
    id: 2,
    bookId: 2,
    bookTitle: "The Midnight Library",
    reviewer: "Emily Parker",
    reviewerType: "Bookworm",
    avatar: "https://i.pravatar.cc/150?img=32",
    rating: 4,
    date: "2024-10-18",
    title: "A Beautiful Exploration of Life's What-Ifs",
    content: "Matt Haig crafts a deeply moving narrative about regret, choice, and second chances. While the premise is fantastical, the emotions are profoundly real.",
    likes: 156,
    verified: false,
  },
  {
    id: 3,
    bookId: 3,
    bookTitle: "Atomic Habits",
    reviewer: "Prof. Michael Chen",
    reviewerType: "Psychology Expert",
    avatar: "https://i.pravatar.cc/150?img=58",
    rating: 5,
    date: "2024-10-10",
    title: "The Definitive Guide to Behavioral Change",
    content: "As someone who has studied behavioral psychology for over 20 years, I can confidently say this is one of the most practical and accessible books on habit formation.",
    likes: 445,
    verified: true,
  },
  {
    id: 4,
    bookId: 4,
    bookTitle: "Where the Crawdads Sing",
    reviewer: "Jennifer Taylor",
    reviewerType: "Literary Critic",
    avatar: "https://i.pravatar.cc/150?img=23",
    rating: 5,
    date: "2024-10-12",
    title: "A Stunning Debut",
    content: "Delia Owens weaves together a coming-of-age story, a murder mystery, and a love letter to nature. The writing is lyrical, the characters are vivid.",
    likes: 189,
    verified: true,
  },
  {
    id: 5,
    bookId: 1,
    bookTitle: "Project Hail Mary",
    reviewer: "Tom Rodriguez",
    reviewerType: "Bookworm",
    avatar: "https://i.pravatar.cc/150?img=67",
    rating: 5,
    date: "2024-10-20",
    title: "Couldn't Put It Down!",
    content: "I'm not usually into sci-fi, but this book converted me. The humor, the science, the friendship that develops - everything about it is perfect!",
    likes: 98,
    verified: false,
  },
]

export const mockForumPosts = [
  {
    id: 1,
    bookId: 1,
    bookTitle: "Project Hail Mary",
    author: "Alex Johnson",
    avatar: "https://i.pravatar.cc/150?img=12",
    date: "2024-10-20T10:30:00",
    title: "The Science Behind Rocky's Composition",
    content: "Just finished reading and I'm blown away by the scientific accuracy. Anyone else dive into the research?",
    useful: 45,
    notUseful: 2,
    replies: 12,
    aboutMe: "Aerospace engineer and lifelong sci-fi nerd who journals every launch and late-night reading session.",
    aiSummary: "Alex gravitates toward hard science fiction, meticulous world-building, and stories that balance technical detail with emotional stakes.",
  },
  {
    id: 2,
    bookId: 2,
    bookTitle: "The Midnight Library",
    author: "Maria Santos",
    avatar: "https://i.pravatar.cc/150?img=28",
    date: "2024-10-19T15:45:00",
    title: "Which Life Would You Choose?",
    content: "The concept of exploring all your possible lives really hit me hard. If you could visit your Midnight Library, which life would you want to peek into?",
    useful: 67,
    notUseful: 1,
    replies: 23,
    aboutMe: "Latinx lit teacher who binges magical realism, Studio Ghibli comfort films, and thoughtful narrative games.",
    aiSummary: "Maria loves reflective fiction with speculative twists, heartfelt animated storytelling, and interactive narratives that explore identity and choice.",
  },
  {
    id: 3,
    bookId: 3,
    bookTitle: "Atomic Habits",
    author: "David Kim",
    avatar: "https://i.pravatar.cc/150?img=51",
    date: "2024-10-18T09:20:00",
    title: "90 Days of Implementation - My Results",
    content: "I've been applying the principles from this book for 90 days now. The compound effect is REAL.",
    useful: 123,
    notUseful: 3,
    replies: 34,
    aboutMe: "Product designer tracking every micro-habit, swapping productivity podcasts with friends, and speedrunning cozy indie games.",
    aiSummary: "David seeks pragmatic self-improvement frameworks, uplifting productivity content, and intentional media that reinforces steady personal growth.",
  },
]

export const interestCategories = {
  films: [
    "Interstellar", "The Shawshank Redemption", "Inception", "The Matrix",
    "Pulp Fiction", "The Dark Knight", "Forrest Gump", "Fight Club",
    "The Godfather", "The Lord of the Rings", "Star Wars", "Everything Everywhere All at Once",
    "Parasite", "Blade Runner 2049", "Dune", "The Martian"
  ],
  anime: [
    "Attack on Titan", "Death Note", "Fullmetal Alchemist",
    "Steins;Gate", "Cowboy Bebop", "One Punch Man", "My Hero Academia",
    "Demon Slayer", "Your Name", "Spirited Away", "Violet Evergarden",
    "Made in Abyss", "Mob Psycho 100", "Jujutsu Kaisen"
  ],
  games: [
    "The Last of Us", "God of War", "Red Dead Redemption 2",
    "The Witcher 3", "Elden Ring", "Hades", "Celeste", "Hollow Knight",
    "Portal 2", "Half-Life: Alyx", "Minecraft", "Stardew Valley",
    "Kerbal Space Program", "Civilization VI", "XCOM 2"
  ],
  socialMedia: [
    "BookTok recommendations", "Writing tips", "Author interviews",
    "Book reviews", "Productivity content", "Philosophy discussions",
    "Science facts", "History threads", "Literary analysis", "Book memes",
    "Reading challenges", "Bookstagram aesthetics"
  ],
  hobbies: [
    "Reading", "Writing", "Journaling", "Meditation", "Hiking",
    "Photography", "Cooking", "Gardening", "Painting", "Music",
    "Yoga", "Board games", "Chess", "Astronomy", "Bird watching"
  ],
  genres: [
    "Science Fiction", "Fantasy", "Mystery", "Thriller", "Romance",
    "Historical Fiction", "Literary Fiction", "Horror", "Biography",
    "Self-Help", "Psychology", "Philosophy", "Science", "History",
    "True Crime", "Memoir", "Poetry", "Adventure"
  ],
  miscellaneous: [
    "Deep philosophical rabbit holes", "Unhinged humor & chaos", "Ambiguous endings",
    "Found family trope", "Existential crises", "Narrators who lie to you",
    "Books that make you question reality", "Stories within stories", "Non-linear narratives",
    "Protagonists who are morally gray", "Unreliable narrators", "Meta storytelling",
    "Books that break the fourth wall", "Stories about stories", "Time travel paradoxes",
    "Parallel universe exploration", "Mind-bending concepts", "Whimsical absurdity"
  ]
}
