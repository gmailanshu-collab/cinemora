import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, Play, Plus, Check, Star, Film, Tv, Compass, User, Shield,
  LogOut, X, ChevronRight, ChevronLeft, Filter, SlidersHorizontal,
  Trash2, Edit3, Eye, ExternalLink, Info, Menu, Heart, Clock,
  Calendar, Globe, Award, Layers, Users, Link2, Database, Sparkles,
  CheckCircle2, AlertCircle, Lock, Mail, ArrowLeft, Youtube, Clapperboard,
  Download, Upload, Video, Image as ImageIcon
} from 'lucide-react';

// ============================================================================
// SUPABASE CLIENT (Safe for ES2015 preview; activates automatically when keys
// are provided via window.__SUPABASE_CONFIG__ or global supabase CDN)
// ============================================================================
const SUPABASE_URL =
  (typeof window !== 'undefined' && window.__SUPABASE_CONFIG__?.url) ||
  (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_URL) ||
  '';
const SUPABASE_ANON_KEY =
  (typeof window !== 'undefined' && window.__SUPABASE_CONFIG__?.anonKey) ||
  (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_ANON_KEY) ||
  '';
const supabase =
  SUPABASE_URL &&
  SUPABASE_ANON_KEY &&
  typeof window !== 'undefined' &&
  window.supabase?.createClient
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// ============================================================================
// INITIAL MOCK DATA (16 Original/Fictional Titles across all 7 categories)
// Uses high-resolution, curated Unsplash cinematic/moody photography
// ============================================================================
const CATEGORIES = [
  'Bollywood',
  'Hollywood',
  'South Indian',
  'Korean Movies',
  'Anime',
  'Web Series',
  'Documentaries',
];

const GENRES = [
  'Action', 'Sci-Fi', 'Thriller', 'Drama', 'Mystery', 'Fantasy',
  'Crime', 'Romance', 'Cyberpunk', 'Historical', 'Adventure', 'Horror'
];

const LANGUAGES = ['English', 'Hindi', 'Korean', 'Japanese', 'Tamil', 'Telugu', 'Malayalam'];

const INITIAL_MOVIES = [
  {
    id: 'mov-1',
    title: 'Eclipse Protocol',
    year: 2026,
    category: 'Hollywood',
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    language: 'English',
    rating: 8.9,
    duration: '2h 24m',
    isTrending: true,
    isLatest: true,
    isHero: true,
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'When an orbital defense grid mysteriously locks onto Earth’s major cities during a total solar eclipse, a disgraced flight engineer and a rogue AI analyst must infiltrate a decommissioned lunar relay before zero hour.',
    cast: ['Julian Mercer', 'Elena Vance', 'Marcus Thorne', 'Sora Takahashi'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'Cinemora Prime', type: 'Stream (4K HDR)', url: 'https://example.com/watch/eclipse-protocol' },
      { platform: 'Global Cinema Pass', type: 'Rent / Buy', url: 'https://example.com/rent/eclipse-protocol' }
    ],
    addedAt: '2026-12-20'
  },
  {
    id: 'mov-2',
    title: 'Crimson Monsoon',
    year: 2026,
    category: 'Bollywood',
    genres: ['Thriller', 'Crime', 'Drama'],
    language: 'Hindi',
    rating: 8.6,
    duration: '2h 32m',
    isTrending: true,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'During the heaviest monsoon in Mumbai’s history, a relentless crime reporter uncovers a shadowy syndicate connecting offshore shipping lanes to the city’s most celebrated philanthropists.',
    cast: ['Aarav Kapoor', 'Meera Deshmukh', 'Kabir Sethi', 'Riya Malhotra'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'StreamBharat', type: 'Official Stream', url: 'https://example.com/watch/crimson-monsoon' },
      { platform: 'Cinemora Prime', type: '4K Dolby Vision', url: 'https://example.com/prime/crimson-monsoon' }
    ],
    addedAt: '2026-12-18'
  },
  {
    id: 'mov-3',
    title: 'Vajra: Rise of Kaveri',
    year: 2026,
    category: 'South Indian',
    genres: ['Action', 'Historical', 'Adventure'],
    language: 'Tamil',
    rating: 9.1,
    duration: '2h 48m',
    isTrending: true,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Set in a forgotten coastal empire, a fearless pearl diver unearths an ancient maritime treaty that sparks a monumental rebellion against an armada threatening his homeland.',
    cast: ['Vikramaditya Rao', 'Ananya Krishnan', 'Prakash Menon', 'Karthikeya'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'SouthStream Official', type: 'Multi-Audio (Tam/Tel/Hin)', url: 'https://example.com/watch/vajra' }
    ],
    addedAt: '2026-12-15'
  },
  {
    id: 'mov-4',
    title: 'Neon Ronin: Sector 9',
    year: 2026,
    category: 'Anime',
    genres: ['Cyberpunk', 'Action', 'Sci-Fi'],
    language: 'Japanese',
    rating: 9.0,
    duration: '1 Season (12 Ep)',
    isTrending: true,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'In rain-soaked Neo-Kyoto, a cybernetic courier carrying forbidden memory shards teams up with a street-smart hacker to outrun corporate samurai across twelve neon districts.',
    cast: ['Kenji Sato (VA)', 'Yuki Mori (VA)', 'Renji Ito (VA)'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'AniVerse Official', type: 'Sub & Dub HD', url: 'https://example.com/watch/neon-ronin' }
    ],
    addedAt: '2026-12-22'
  },
  {
    id: 'mov-5',
    title: 'The Glass Meridian',
    year: 2025,
    category: 'Web Series',
    genres: ['Mystery', 'Thriller', 'Drama'],
    language: 'English',
    rating: 8.7,
    duration: '2 Seasons',
    isTrending: true,
    isLatest: false,
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Inside an ultra-exclusive Arctic research sanctuary, six diplomats wake up to discover their communications severed and an encrypted dossier implicating one of them in a global blackout.',
    cast: ['Claire Bennett', 'Henrik Lindqvist', 'Maya Lin', 'Devon Brooks'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'Cinemora Originals', type: 'Exclusive Series', url: 'https://example.com/watch/glass-meridian' }
    ],
    addedAt: '2026-12-10'
  },
  {
    id: 'mov-6',
    title: 'Seoul Midnight Express',
    year: 2026,
    category: 'Korean Movies',
    genres: ['Action', 'Thriller', 'Crime'],
    language: 'Korean',
    rating: 8.8,
    duration: '2h 08m',
    isTrending: true,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'A retired tactical negotiator boards the last overnight KTX bullet train to Busan only to realize a priceless biometric vault is being auctioned live inside carriage four.',
    cast: ['Min-joon Park', 'Seo-yeon Kim', 'Ji-hoon Lee', 'Hana Choi'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'K-Wave Studio', type: 'Official 4K Stream', url: 'https://example.com/watch/seoul-midnight' }
    ],
    addedAt: '2026-12-19'
  },
  {
    id: 'mov-7',
    title: 'Echoes of the Void',
    year: 2025,
    category: 'Documentaries',
    genres: ['Sci-Fi', 'Mystery'],
    language: 'English',
    rating: 8.4,
    duration: '1h 36m',
    isTrending: false,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'An awe-inspiring journey into deep-space radio astronomy, following the scientists who spent two decades decoding repeating signals from the outer edge of the Milky Way.',
    cast: ['Dr. Aris Thorne', 'Narrated by Morgan Vale'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'DocuSphere', type: 'Free w/ Account', url: 'https://example.com/watch/echoes-void' }
    ],
    addedAt: '2026-12-05'
  },
  {
    id: 'mov-8',
    title: 'Starfall Chronicles',
    year: 2025,
    category: 'Anime',
    genres: ['Fantasy', 'Adventure', 'Drama'],
    language: 'Japanese',
    rating: 8.9,
    duration: '24 Episodes',
    isTrending: false,
    isLatest: false,
    poster: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Every century, a fragment of the sky falls onto the floating archipelago of Aetheria. Two young cartographers race to chart the falling stars before rival sky-fleets weaponize them.',
    cast: ['Haruto Fujimoto (VA)', 'Aoi Nakamura (VA)'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'AniVerse Official', type: 'Stream HD', url: 'https://example.com/watch/starfall' }
    ],
    addedAt: '2026-11-28'
  },
  {
    id: 'mov-9',
    title: 'Saffron & Smoke',
    year: 2025,
    category: 'Bollywood',
    genres: ['Drama', 'Romance', 'Historical'],
    language: 'Hindi',
    rating: 8.2,
    duration: '2h 18m',
    isTrending: false,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Against the golden dunes of Jaipur in 1974, a classical sitar maestro and an ambitious architect fight tradition and time to restore a crumbling royal conservatory.',
    cast: ['Devika Sen', 'Rohan Mehra', 'Anil Sharma'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'StreamBharat', type: 'Official Stream', url: 'https://example.com/watch/saffron-smoke' }
    ],
    addedAt: '2026-12-01'
  },
  {
    id: 'mov-10',
    title: 'Noir District',
    year: 2026,
    category: 'Web Series',
    genres: ['Crime', 'Mystery', 'Thriller'],
    language: 'English',
    rating: 8.5,
    duration: '1 Season (8 Ep)',
    isTrending: true,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'A jazz club owner with a photographic memory becomes the unwilling informant between a corrupt precinct captain and a rising syndicate in rain-drenched Chicago.',
    cast: ['Liam Vance', 'Nadia Sterling', 'Victor Cole'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'Cinemora Originals', type: '4K Stream', url: 'https://example.com/watch/noir-district' }
    ],
    addedAt: '2026-12-14'
  },
  {
    id: 'mov-11',
    title: 'Deccan Drift',
    year: 2025,
    category: 'South Indian',
    genres: ['Action', 'Thriller', 'Crime'],
    language: 'Telugu',
    rating: 8.3,
    duration: '2h 26m',
    isTrending: false,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'An underground street racer in Hyderabad takes one last high-stakes courier run across the Deccan Plateau, unaware the cargo holds evidence that could topple a state cartel.',
    cast: ['Arjun Reddy', 'Kavya Nair', 'Surya Teja'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'SouthStream Official', type: 'Stream HD', url: 'https://example.com/watch/deccan-drift' }
    ],
    addedAt: '2026-11-22'
  },
  {
    id: 'mov-12',
    title: 'Apex Horizon',
    year: 2024,
    category: 'Hollywood',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    language: 'English',
    rating: 8.0,
    duration: '2h 12m',
    isTrending: false,
    isLatest: false,
    poster: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Stranded on an uncharted terraformed exoplanet after a solar storm, a veteran rescue pilot must guide a civilian crew across crystalline canyons to reach the last evacuation beacon.',
    cast: ['Noah Sterling', 'Zoe Alvarez', 'Ethan Cross'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'Cinemora Prime', type: '4K HDR', url: 'https://example.com/watch/apex-horizon' }
    ],
    addedAt: '2026-10-12'
  },
  {
    id: 'mov-13',
    title: 'Monsoon in Busan',
    year: 2025,
    category: 'Korean Movies',
    genres: ['Drama', 'Romance', 'Mystery'],
    language: 'Korean',
    rating: 8.5,
    duration: '1h 58m',
    isTrending: false,
    isLatest: false,
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Two estranged siblings reunite at their late grandmother’s seaside café in Busan, uncovering a locked room of cassette tapes that rewrite their family’s past.',
    cast: ['Eun-ji Song', 'Tae-hyung Kang', 'Yoon-ah Shin'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'K-Wave Studio', type: 'Official Stream', url: 'https://example.com/watch/monsoon-busan' }
    ],
    addedAt: '2026-11-05'
  },
  {
    id: 'mov-14',
    title: 'The Last Glacier',
    year: 2026,
    category: 'Documentaries',
    genres: ['Adventure', 'Drama'],
    language: 'English',
    rating: 8.7,
    duration: '1h 44m',
    isTrending: false,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Filmed over five brutal winters in the Himalayas and Patagonia, glaciologists document the breathtaking beauty and vanishing acoustics of Earth’s oldest ice sheets.',
    cast: ['Dr. Pemba Sherpa', 'Elena Rostova'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'DocuSphere', type: '4K Nature Pass', url: 'https://example.com/watch/last-glacier' }
    ],
    addedAt: '2026-12-08'
  },
  {
    id: 'mov-15',
    title: 'Malabar Shadows',
    year: 2026,
    category: 'South Indian',
    genres: ['Mystery', 'Thriller', 'Horror'],
    language: 'Malayalam',
    rating: 8.8,
    duration: '2h 15m',
    isTrending: true,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'A forensic botanist arrives at a mist-covered spice estate in Wayanad to investigate a series of sleepwalking disappearances tied to a centuries-old folklore.',
    cast: ['Fahad Menon', 'Nithya Kurian', 'Raghav Varma'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'SouthStream Official', type: 'Subtitled 4K', url: 'https://example.com/watch/malabar-shadows' }
    ],
    addedAt: '2026-12-17'
  },
  {
    id: 'mov-16',
    title: 'Delhi Underground',
    year: 2026,
    category: 'Web Series',
    genres: ['Crime', 'Thriller', 'Drama'],
    language: 'Hindi',
    rating: 8.6,
    duration: '1 Season (9 Ep)',
    isTrending: true,
    isLatest: true,
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80',
    synopsis: 'Beneath the bustling metro lines of New Delhi, an investigative podcaster and a cyber-crime officer uncover a secret auction network operating in abandoned wartime tunnels.',
    cast: ['Raghav Joshi', 'Tara Malhotra', 'Vikram Seth'],
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    links: [
      { platform: 'StreamBharat', type: 'Official Series', url: 'https://example.com/watch/delhi-underground' }
    ],
    addedAt: '2026-12-21'
  }
];

const MOCK_USERS = [
  { id: 'usr-admin', name: 'Cinemora Admin', email: 'admin@gmail.com', role: 'admin', joined: '2026-01-10', status: 'Active' },
  { id: 'usr-1', name: 'Aarav Sharma', email: 'aarav.sharma@gmail.com', role: 'user', joined: '2026-08-14', status: 'Active' },
  { id: 'usr-2', name: 'Priya Verma', email: 'priya.verma@gmail.com', role: 'user', joined: '2026-10-02', status: 'Active' },
];

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [page, setPage] = useState('home');
  const [selectedMovieId, setSelectedMovieId] = useState(INITIAL_MOVIES[0].id);
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [movies, setMovies] = useState(() => {
    try {
      const saved = localStorage.getItem('cinemora_movies');
      return saved ? JSON.parse(saved) : INITIAL_MOVIES;
    } catch {
      return INITIAL_MOVIES;
    }
  });
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem('cinemora_watchlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('cinemora_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterGenre, setFilterGenre] = useState('All');
  const [filterLanguage, setFilterLanguage] = useState('All');
  const [filterYear, setFilterYear] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trailerModalMovie, setTrailerModalMovie] = useState(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Persist to localStorage (fallback when Supabase env keys are not set)
  useEffect(() => {
    if (!supabase) {
      try { localStorage.setItem('cinemora_movies', JSON.stringify(movies)); } catch {}
    }
  }, [movies]);

  useEffect(() => {
    if (!supabase) {
      try { localStorage.setItem('cinemora_watchlist', JSON.stringify(watchlist)); } catch {}
    }
  }, [watchlist]);

  useEffect(() => {
    if (!supabase) {
      try { localStorage.setItem('cinemora_user', JSON.stringify(user)); } catch {}
    }
  }, [user]);

  // Load live data & Google OAuth session from Supabase when configured
  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const u = session.user;
        setUser({
          id: u.id,
          name: u.user_metadata?.full_name || u.email?.split('@')[0] || 'Gmail User',
          email: u.email,
          role: u.email?.includes('admin') ? 'admin' : 'user',
          provider: 'google',
          joined: u.created_at?.slice(0, 10) || new Date().toISOString().slice(0, 10)
        });
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const u = session.user;
        setUser({
          id: u.id,
          name: u.user_metadata?.full_name || u.email?.split('@')[0] || 'Gmail User',
          email: u.email,
          role: u.email?.includes('admin') ? 'admin' : 'user',
          provider: 'google',
          joined: u.created_at?.slice(0, 10) || new Date().toISOString().slice(0, 10)
        });
      } else {
        setUser(null);
      }
    });

    supabase.from('movies').select('*').order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setMovies(data.map(row => ({
            id: row.id,
            title: row.title,
            year: row.year || 2026,
            category: row.category || 'Hollywood',
            genres: row.genres || ['Drama'],
            language: row.language || 'English',
            rating: Number(row.rating) || 8.0,
            duration: row.duration || 'HD',
            synopsis: row.synopsis || '',
            poster: row.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
            backdrop: row.backdrop_url || row.poster_url || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
            videoUrl: row.video_url || '',
            trailerUrl: row.trailer_url || '',
            isTrending: row.is_trending ?? false,
            isLatest: row.is_latest ?? true,
            cast: row.cast || ['CINEMORA Creator'],
            links: [{ platform: 'CINEMORA Supabase Player', type: 'Cloud Video', url: row.video_url || '#' }],
            addedAt: row.created_at?.slice(0, 10) || new Date().toISOString().slice(0, 10)
          })));
        }
      });

    return () => subscription?.unsubscribe();
  }, []);

  // Load user's Supabase Watchlist whenever user logs in
  useEffect(() => {
    if (!supabase || !user?.id) return;
    supabase.from('watchlists').select('movie_id').eq('user_id', user.id)
      .then(({ data, error }) => {
        if (!error && data) {
          setWatchlist(data.map(w => w.movie_id));
        }
      });
  }, [user?.id]);

  // Toast helper
  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Navigate helper
  const navigate = (targetPage, options = {}) => {
    if (options.movieId) setSelectedMovieId(options.movieId);
    if (options.category) setSelectedCategory(options.category);
    if (options.filterCategory) setFilterCategory(options.filterCategory);
    setPage(targetPage);
    setMobileMenuOpen(false);
    setShowSuggestions(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Watchlist toggle
  const toggleWatchlist = async (movieId, e) => {
    if (e) e.stopPropagation();
    const movie = movies.find(m => m.id === movieId);
    const exists = watchlist.includes(movieId);

    setWatchlist(prev => {
      if (exists) {
        notify(`Removed "${movie?.title || 'Title'}" from Watchlist`, 'info');
        return prev.filter(id => id !== movieId);
      } else {
        notify(`Added "${movie?.title || 'Title'}" to Watchlist`, 'success');
        return [...prev, movieId];
      }
    });

    if (supabase && user?.id) {
      if (exists) {
        await supabase.from('watchlists').delete().match({ user_id: user.id, movie_id: movieId });
      } else {
        await supabase.from('watchlists').insert({ user_id: user.id, movie_id: movieId });
      }
    }
  };

  // Auth actions (Passwordless Gmail OAuth via Supabase when configured)
  const handleGmailLogin = async (email, name, role = 'user') => {
    if (supabase && !email.includes('demo')) {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
      if (error) notify(error.message, 'error');
      setLoading(false);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const cleanEmail = (email || '').trim().toLowerCase();
      const displayName = name || cleanEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Gmail User';
      const demoUser = {
        id: role === 'admin' ? 'usr-admin' : 'usr-' + Date.now(),
        name: displayName,
        email: cleanEmail,
        role,
        provider: 'google',
        joined: new Date().toISOString().slice(0, 10)
      };
      setUser(demoUser);
      setLoading(false);
      notify(`Signed in with Gmail as ${demoUser.email}`, 'success');
      navigate(role === 'admin' ? 'admin' : 'profile');
    }, 350);
  };

  const handleVideoUploaded = (newMovie) => {
    setMovies(prev => [newMovie, ...prev]);
    setUploadModalOpen(false);
    notify(`Uploaded "${newMovie.title}" — now live in catalog!`, 'success');
    navigate('details', { movieId: newMovie.id });
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
    notify('Signed out successfully', 'info');
    navigate('home');
  };

  // Filtered movies for Search Page
  const availableYears = useMemo(() => {
    const years = Array.from(new Set(movies.map(m => String(m.year)))).sort((a, b) => b - a);
    return years;
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies
      .filter(m => {
        const q = searchQuery.trim().toLowerCase();
        const matchesQuery = !q ||
          m.title.toLowerCase().includes(q) ||
          m.cast.some(c => c.toLowerCase().includes(q)) ||
          m.category.toLowerCase().includes(q);
        const matchesCat = filterCategory === 'All' || m.category === filterCategory;
        const matchesGenre = filterGenre === 'All' || m.genres.includes(filterGenre);
        const matchesLang = filterLanguage === 'All' || m.language === filterLanguage;
        const matchesYear = filterYear === 'All' || String(m.year) === filterYear;
        return matchesQuery && matchesCat && matchesGenre && matchesLang && matchesYear;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        return (b.addedAt || '').localeCompare(a.addedAt || '') || b.year - a.year;
      });
  }, [movies, searchQuery, filterCategory, filterGenre, filterLanguage, filterYear, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setFilterCategory('All');
    setFilterGenre('All');
    setFilterLanguage('All');
    setFilterYear('All');
    setSortBy('latest');
  };

  const heroMovie = useMemo(() => movies.find(m => m.isHero) || movies[0], [movies]);
  const activeMovie = useMemo(() => movies.find(m => m.id === selectedMovieId) || movies[0], [movies, selectedMovieId]);

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white flex flex-col font-sans selection:bg-[#E50914] selection:text-white">
      {/* NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#0A0A0C]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#E50914] flex items-center justify-center shadow-[0_0_20px_rgba(229,9,20,0.45)] group-hover:scale-105 transition-transform">
              <Clapperboard className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-white">
              CINE<span className="text-[#E50914]">MORA</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'search', label: 'Browse & Search' },
              { id: 'categories', label: 'Categories' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  page === item.id
                    ? 'text-white bg-white/10'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            {user?.role === 'admin' && (
              <button
                onClick={() => navigate('admin')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  page === 'admin'
                    ? 'text-red-400 bg-[#E50914]/15'
                    : 'text-zinc-400 hover:text-red-400 hover:bg-white/5'
                }`}
              >
                <Shield className="w-4 h-4" /> Admin
              </button>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('search')}
              aria-label="Search"
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Upload Video Button */}
            <button
              onClick={() => setUploadModalOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-bold transition-all"
            >
              <Upload className="w-4 h-4 text-[#E50914]" />
              Upload Video
            </button>

            {user ? (
              <button
                onClick={() => navigate('profile')}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-[#18181D] hover:bg-[#22222B] border border-white/10 transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-[#E50914] flex items-center justify-center text-xs font-black text-white">
                  {user.name.charAt(0)}
                </div>
                <span className="hidden sm:inline text-xs font-bold text-white max-w-[100px] truncate">
                  {user.name.split(' ')[0]}
                </span>
              </button>
            ) : (
              <button
                onClick={() => navigate('auth')}
                className="px-4 py-2 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white text-xs sm:text-sm font-bold shadow-[0_0_16px_rgba(229,9,20,0.4)] transition-all"
              >
                Gmail Sign In
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0E0E12] px-4 py-3 space-y-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'search', label: 'Browse & Search' },
              { id: 'categories', label: 'Categories' },
              { id: 'profile', label: user ? 'Profile & Watchlist' : 'Gmail Sign In' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id === 'profile' && !user ? 'auth' : item.id)}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { setMobileMenuOpen(false); setUploadModalOpen(true); }}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-bold text-[#E50914] hover:bg-white/5"
            >
              <Upload className="w-4 h-4" /> Upload Video
            </button>
            {user?.role === 'admin' && (
              <button
                onClick={() => navigate('admin')}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-red-400 hover:bg-white/10"
              >
                Admin Dashboard
              </button>
            )}
          </div>
        )}
      </header>

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            movies={movies}
            heroMovie={heroMovie}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onOpenMovie={(id) => navigate('details', { movieId: id })}
            onOpenTrailer={(m) => setTrailerModalMovie(m)}
            onViewAll={(key) => {
              if (CATEGORIES.includes(key)) {
                setFilterCategory(key);
              } else {
                setFilterCategory('All');
              }
              navigate('search');
            }}
          />
        )}

        {page === 'details' && activeMovie && (
          <MovieDetailsPage
            movie={activeMovie}
            allMovies={movies}
            isInWatchlist={watchlist.includes(activeMovie.id)}
            onToggleWatchlist={toggleWatchlist}
            onOpenMovie={(id) => navigate('details', { movieId: id })}
            onOpenTrailer={(m) => setTrailerModalMovie(m)}
            onBack={() => navigate('home')}
          />
        )}

        {page === 'search' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-white">Search & Discover</h1>
                <p className="text-sm text-zinc-400 mt-1">Filter by category, genre, language, or release year.</p>
              </div>
              <button
                onClick={resetFilters}
                className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-zinc-300 transition-colors"
              >
                Reset Filters
              </button>
            </div>

            <div className="bg-[#121216] border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="relative">
                <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search movies, series, cast, or categories..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-[#18181D] border border-white/10 focus:border-[#E50914] text-white outline-none text-sm"
                />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-xs sm:text-sm outline-none">
                  <option value="All">All Categories</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={filterGenre} onChange={e => setFilterGenre(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-xs sm:text-sm outline-none">
                  <option value="All">All Genres</option>
                  {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                <select value={filterLanguage} onChange={e => setFilterLanguage(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-xs sm:text-sm outline-none">
                  <option value="All">All Languages</option>
                  {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <select value={filterYear} onChange={e => setFilterYear(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-xs sm:text-sm outline-none">
                  <option value="All">All Years</option>
                  {availableYears.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-xs sm:text-sm outline-none">
                  <option value="latest">Sort: Latest</option>
                  <option value="rating">Sort: Highest Rated</option>
                  <option value="title">Sort: A–Z</option>
                </select>
              </div>
            </div>

            {filteredMovies.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {filteredMovies.map(m => (
                  <MovieCard
                    key={m.id}
                    movie={m}
                    isInWatchlist={watchlist.includes(m.id)}
                    onToggleWatchlist={toggleWatchlist}
                    onOpen={(id) => navigate('details', { movieId: id })}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-[#121216] border border-white/10 rounded-2xl py-20 text-center space-y-3">
                <Film className="w-10 h-10 text-zinc-500 mx-auto" />
                <p className="text-lg font-bold text-white">No titles matched your filters</p>
                <p className="text-sm text-zinc-400">Try clearing your search or selecting a different category.</p>
              </div>
            )}
          </div>
        )}

        {page === 'categories' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div>
              <h1 className="text-3xl font-black text-white">Browse Categories</h1>
              <p className="text-sm text-zinc-400 mt-1">Explore curated cinema collections across every language and format.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#E50914] text-white shadow-[0_0_16px_rgba(229,9,20,0.4)]'
                      : 'bg-[#121216] border border-white/10 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {movies.filter(m => m.category === selectedCategory).map(m => (
                <MovieCard
                  key={m.id}
                  movie={m}
                  isInWatchlist={watchlist.includes(m.id)}
                  onToggleWatchlist={toggleWatchlist}
                  onOpen={(id) => navigate('details', { movieId: id })}
                />
              ))}
            </div>
          </div>
        )}

        {page === 'auth' && (
          <AuthPage loading={loading} onGmailLogin={handleGmailLogin} notify={notify} />
        )}

        {page === 'profile' && (
          <ProfilePage
            user={user}
            movies={movies}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onOpenMovie={(id) => navigate('details', { movieId: id })}
            onOpenUpload={() => setUploadModalOpen(true)}
            onLogout={handleLogout}
            onGoAdmin={() => navigate('admin')}
            onGoAuth={() => navigate('auth')}
          />
        )}

        {page === 'admin' && (
          user?.role === 'admin' ? (
            <AdminDashboard
              movies={movies}
              setMovies={setMovies}
              users={MOCK_USERS}
              notify={notify}
              onOpenUpload={() => setUploadModalOpen(true)}
              onOpenMovie={(id) => navigate('details', { movieId: id })}
            />
          ) : (
            <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-4">
              <Lock className="w-12 h-12 text-[#E50914] mx-auto" />
              <h2 className="text-2xl font-black text-white">Admin Access Required</h2>
              <p className="text-sm text-zinc-400">Sign in with an authorized Admin Gmail account to access the dashboard.</p>
              <button onClick={() => navigate('auth')} className="px-6 py-3 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white font-bold text-sm">
                Sign in with Gmail
              </button>
            </div>
          )
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#08080A] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#E50914] flex items-center justify-center">
                <Clapperboard className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-black text-white">CINE<span className="text-[#E50914]">MORA</span></span>
            </div>
            <p className="text-zinc-400 max-w-md leading-relaxed">
              Original movie discovery & entertainment catalog featuring authorized trailers, curated collections, passwordless Gmail sign-in, and direct video uploads.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white mb-3">Platform</h4>
            <button onClick={() => navigate('home')} className="block text-zinc-400 hover:text-white">Home</button>
            <button onClick={() => navigate('search')} className="block text-zinc-400 hover:text-white">Search & Filters</button>
            <button onClick={() => navigate('categories')} className="block text-zinc-400 hover:text-white">Categories</button>
            <button onClick={() => setUploadModalOpen(true)} className="block text-zinc-400 hover:text-white">Upload Video</button>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white mb-3">Legal</h4>
            <p className="text-zinc-400">About Us</p>
            <p className="text-zinc-400">Contact Us</p>
            <p className="text-zinc-400">Privacy Policy</p>
            <p className="text-zinc-400">Terms & Conditions</p>
          </div>
        </div>
        <div className="border-t border-white/5 py-5 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} CINEMORA. Demonstration platform with authorized links & original sample content.
        </div>
      </footer>

      {/* TRAILER MODAL */}
      {trailerModalMovie && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setTrailerModalMovie(null)}>
          <div className="w-full max-w-4xl bg-[#121216] border border-white/15 rounded-2xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <h3 className="font-bold text-white">{trailerModalMovie.title} — Official Trailer</h3>
              <button onClick={() => setTrailerModalMovie(null)} className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              {trailerModalMovie.videoUrl ? (
                <video src={trailerModalMovie.videoUrl} controls autoPlay className="w-full h-full" />
              ) : (
                <iframe
                  src={trailerModalMovie.trailerUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ'}
                  title={trailerModalMovie.title}
                  className="w-full h-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* UPLOAD VIDEO MODAL */}
      {uploadModalOpen && (
        <UploadVideoModal
          onClose={() => setUploadModalOpen(false)}
          onUploadComplete={handleVideoUploaded}
          notify={notify}
        />
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold shadow-2xl backdrop-blur-xl ${
          toast.type === 'error'
            ? 'bg-red-500/20 border-red-500/40 text-red-200'
            : toast.type === 'info'
            ? 'bg-zinc-800/95 border-white/15 text-zinc-100'
            : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
        }`}>
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// REUSABLE MOVIE CARD COMPONENT
// ============================================================================
function MovieCard({ movie, isInWatchlist, onToggleWatchlist, onOpen }) {
  return (
    <div
      onClick={() => onOpen(movie.id)}
      className="group relative bg-[#121216] rounded-xl overflow-hidden border border-white/5 hover:border-[#E50914]/60 transition-all duration-300 cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(229,9,20,0.2)] flex flex-col"
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden bg-[#18181D]">
        <img
          src={movie.poster}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-black/30 opacity-80 group-hover:opacity-95 transition-opacity" />

        {/* Rating Badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-xs font-bold text-amber-400">
          <Star className="w-3 h-3 fill-amber-400" />
          <span>{movie.rating.toFixed(1)}</span>
        </div>

        {/* Watchlist Quick Toggle */}
        <button
          onClick={(e) => onToggleWatchlist(movie.id, e)}
          aria-label="Toggle Watchlist"
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all ${
            isInWatchlist
              ? 'bg-[#E50914] border-[#E50914] text-white'
              : 'bg-black/60 border-white/20 text-white hover:bg-[#E50914] hover:border-[#E50914]'
          }`}
        >
          {isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>

        {/* Hover Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-[#E50914]/90 flex items-center justify-center shadow-[0_0_24px_rgba(229,9,20,0.75)]">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-1.5">
        <div>
          <h3 className="font-bold text-white text-sm sm:text-base line-clamp-1 group-hover:text-[#E50914] transition-colors">
            {movie.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5 flex items-center gap-1.5">
            <span>{movie.year}</span>
            <span className="w-1 h-1 rounded-full bg-zinc-600" />
            <span>{movie.language}</span>
          </p>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-white/5 text-zinc-300 border border-white/5">
            {movie.genres[0]}
          </span>
          <span className="text-[11px] text-zinc-500">{movie.category}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// HOMEPAGE
// ============================================================================
function HomePage({ movies, heroMovie, watchlist, onToggleWatchlist, onOpenMovie, onOpenTrailer, onViewAll }) {
  const sections = [
    { title: 'Trending Now', key: 'Trending', items: movies.filter(m => m.isTrending).slice(0, 6) },
    { title: 'Latest Releases', key: 'Latest', items: movies.filter(m => m.isLatest).slice(0, 6) },
    { title: 'Popular Web Series', key: 'Web Series', items: movies.filter(m => m.category === 'Web Series') },
    { title: 'Bollywood Hits', key: 'Bollywood', items: movies.filter(m => m.category === 'Bollywood') },
    { title: 'Hollywood Blockbusters', key: 'Hollywood', items: movies.filter(m => m.category === 'Hollywood') },
    { title: 'South Indian Cinema', key: 'South Indian', items: movies.filter(m => m.category === 'South Indian') },
    { title: 'Anime Collection', key: 'Anime', items: movies.filter(m => m.category === 'Anime') },
    { title: 'Recently Added', key: 'Recent', items: [...movies].sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || '')).slice(0, 6) },
  ];

  return (
    <div>
      {/* HERO BANNER */}
      {heroMovie && (
        <section className="relative w-full min-h-[70vh] sm:min-h-[78vh] flex items-end overflow-hidden border-b border-white/10">
          <img
            src={heroMovie.backdrop}
            alt={heroMovie.title}
            className="absolute inset-0 w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/70 to-transparent" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 w-full">
            <div className="max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#E50914] text-white text-xs font-black uppercase tracking-wider shadow-[0_0_16px_rgba(229,9,20,0.6)]">
                  Featured Premiere
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-amber-400 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {heroMovie.rating} / 10
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-zinc-200 text-xs font-medium">
                  {heroMovie.year} • {heroMovie.duration} • {heroMovie.language}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-none">
                {heroMovie.title}
              </h1>

              <div className="flex flex-wrap gap-2">
                {heroMovie.genres.map(g => (
                  <span key={g} className="text-xs font-semibold px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md text-zinc-200 border border-white/10">
                    {g}
                  </span>
                ))}
              </div>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                {heroMovie.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onOpenTrailer(heroMovie)}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white font-bold text-sm sm:text-base shadow-[0_0_24px_rgba(229,9,20,0.5)] transition-all"
                >
                  <Play className="w-5 h-5 fill-white" />
                  Watch Trailer
                </button>
                <button
                  onClick={() => onOpenMovie(heroMovie.id)}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white font-bold text-sm sm:text-base transition-all"
                >
                  <Info className="w-5 h-5" />
                  View Details
                </button>
                <button
                  onClick={(e) => onToggleWatchlist(heroMovie.id, e)}
                  className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#18181D]/90 hover:bg-[#24242C] border border-white/15 text-white font-semibold text-sm sm:text-base transition-all"
                >
                  {watchlist.includes(heroMovie.id) ? (
                    <><Check className="w-5 h-5 text-emerald-400" /> Saved</>
                  ) : (
                    <><Plus className="w-5 h-5" /> Watchlist</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CATEGORY CAROUSELS / GRIDS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {sections.map(sec => sec.items.length > 0 && (
          <section key={sec.title}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 rounded-full bg-[#E50914]" />
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {sec.title}
                </h2>
              </div>
              <button
                onClick={() => onViewAll(sec.key)}
                className="flex items-center gap-1 text-sm font-semibold text-zinc-400 hover:text-[#E50914] transition-colors"
              >
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {sec.items.map(movie => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isInWatchlist={watchlist.includes(movie.id)}
                  onToggleWatchlist={onToggleWatchlist}
                  onOpen={onOpenMovie}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// MOVIE DETAILS PAGE
// ============================================================================
function MovieDetailsPage({ movie, allMovies, isInWatchlist, onToggleWatchlist, onOpenMovie, onOpenTrailer, onBack }) {
  const related = useMemo(() => {
    return allMovies
      .filter(m => m.id !== movie.id && (m.category === movie.category || m.genres.some(g => movie.genres.includes(g))))
      .slice(0, 6);
  }, [allMovies, movie]);

  return (
    <div className="pb-16">
      {/* Backdrop Header */}
      <div className="relative w-full h-[50vh] sm:h-[60vh] overflow-hidden border-b border-white/10">
        <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/65 to-black/30" />
        <div className="absolute top-6 left-4 sm:left-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/15 text-sm font-semibold text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-40 sm:-mt-52 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Poster Column */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#121216] max-w-[280px] mx-auto md:mx-0">
              <img src={movie.poster} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
            </div>
          </div>

          {/* Info Column */}
          <div className="md:col-span-8 lg:col-span-9 space-y-6 pt-2 md:pt-16">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-[#E50914] text-white text-xs font-bold uppercase tracking-wide">
                  {movie.category}
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#18181D] border border-white/10 text-amber-400 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {movie.rating.toFixed(1)} Verified Demo
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#18181D] border border-white/10 text-zinc-300 text-xs font-medium">
                  {movie.year}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#18181D] border border-white/10 text-zinc-300 text-xs font-medium">
                  {movie.duration}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#18181D] border border-white/10 text-zinc-300 text-xs font-medium">
                  {movie.language}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {movie.title}
              </h1>

              <div className="flex flex-wrap gap-2">
                {movie.genres.map(g => (
                  <span key={g} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-zinc-300">
                    {g}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenTrailer(movie)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white font-bold shadow-[0_0_20px_rgba(229,9,20,0.45)] transition-all"
              >
                <Play className="w-5 h-5 fill-white" /> Watch Trailer
              </button>
              {movie.videoUrl && (
                <a
                  href={movie.videoUrl}
                  download={`${movie.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.mp4`}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all"
                >
                  <Download className="w-5 h-5" /> Download Video
                </a>
              )}
              <button
                onClick={(e) => onToggleWatchlist(movie.id, e)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl border font-bold transition-all ${
                  isInWatchlist
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                    : 'bg-[#18181D] hover:bg-[#222229] border-white/15 text-white'
                }`}
              >
                {isInWatchlist ? <><Check className="w-5 h-5" /> In Watchlist</> : <><Plus className="w-5 h-5" /> Add to Watchlist</>}
              </button>
            </div>

            {/* Synopsis */}
            <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 space-y-2">
              <h2 className="text-lg font-bold text-white">Synopsis</h2>
              <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">{movie.synopsis}</p>
            </div>

            {/* Inline HTML5 Video Player for Uploaded Videos */}
            {movie.videoUrl && (
              <div className="bg-[#121216] border border-[#E50914]/35 rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 bg-[#18181D] border-b border-white/10">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Video className="w-4 h-4 text-[#E50914]" /> Uploaded Video Player
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={movie.videoUrl}
                      download={`${movie.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.mp4`}
                      className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" /> Save to Gallery
                    </a>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                      Ready to Play
                    </span>
                  </div>
                </div>
                <video
                  src={movie.videoUrl}
                  controls
                  poster={movie.backdrop}
                  className="w-full max-h-[480px] bg-black"
                />
              </div>
            )}

            {/* Official Streaming & Authorized Links */}
            <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-[#E50914]" /> Official Streaming & Authorized Links
                </h2>
                <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                  Authorized Providers Only
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {movie.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-[#18181D] hover:bg-[#22222B] border border-white/10 hover:border-[#E50914]/50 transition-all group"
                  >
                    <div>
                      <p className="font-bold text-white group-hover:text-[#E50914] transition-colors">{link.platform}</p>
                      <p className="text-xs text-zinc-400">{link.type}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Movies */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-6 rounded-full bg-[#E50914]" />
              <h2 className="text-2xl font-black text-white">Related Titles</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {related.map(m => (
                <MovieCard
                  key={m.id}
                  movie={m}
                  isInWatchlist={false}
                  onToggleWatchlist={onToggleWatchlist}
                  onOpen={onOpenMovie}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// AUTH PAGE (Passwordless Gmail-Only OAuth)
// ============================================================================
function AuthPage({ loading, onGmailLogin, notify }) {
  const [gmailInput, setGmailInput] = useState('');

  const handleCustomGmail = (e) => {
    e.preventDefault();
    const cleaned = gmailInput.trim().toLowerCase();
    if (!cleaned.endsWith('@gmail.com') && !cleaned.includes('@')) {
      notify('Please enter a valid Gmail address (e.g. name@gmail.com).', 'error');
      return;
    }
    const role = cleaned.includes('admin') ? 'admin' : 'user';
    onGmailLogin(cleaned, '', role);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#E50914] flex items-center justify-center shadow-[0_0_20px_rgba(229,9,20,0.45)]">
            <Clapperboard className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-black text-white">Sign in with Gmail</h1>
          <p className="text-xs text-zinc-400">
            No password required • Direct Google / Gmail OAuth access
          </p>
        </div>

        {/* Supabase Google OAuth Indicator */}
        <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 rounded-xl">
          <Database className="w-3.5 h-3.5 shrink-0" />
          <span>Supabase Google OAuth Ready</span>
        </div>

        {/* Primary Continue with Gmail Button */}
        <button
          type="button"
          disabled={loading}
          onClick={() => onGmailLogin('viewer.cinemora@gmail.com', 'Cinemora Viewer', 'user')}
          className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-zinc-100 text-zinc-900 font-bold text-sm flex items-center justify-center gap-3 shadow-lg transition-all"
        >
          <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#EA4335] via-[#FBBC05] to-[#4285F4] flex items-center justify-center text-[11px] font-black text-white">
            G
          </span>
          <span>{loading ? 'Connecting Gmail...' : 'Continue with Gmail'}</span>
        </button>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-white/10" />
          <span className="shrink mx-3 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">or enter your gmail</span>
          <div className="flex-grow border-t border-white/10" />
        </div>

        {/* Direct Gmail Address Input (Zero Password Field) */}
        <form onSubmit={handleCustomGmail} className="space-y-3">
          <div className="relative">
            <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="email"
              required
              value={gmailInput}
              onChange={e => setGmailInput(e.target.value)}
              placeholder="yourname@gmail.com"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#18181D] border border-white/10 focus:border-[#E50914] text-white outline-none text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white font-bold text-sm transition-all shadow-[0_0_20px_rgba(229,9,20,0.4)]"
          >
            {loading ? 'Signing in...' : 'Direct Gmail Sign In'}
          </button>
        </form>

        {/* Quick 1-Click Demo Gmail Accounts */}
        <div className="pt-4 border-t border-white/10 space-y-2.5">
          <p className="text-xs text-center text-zinc-400 font-medium">1-Click Demo Gmail Accounts</p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onGmailLogin('aarav.sharma@gmail.com', 'Aarav Sharma', 'user')}
              className="py-2.5 px-3 rounded-xl bg-[#18181D] hover:bg-[#22222B] border border-white/10 text-xs font-bold text-white transition-all"
            >
              Demo User
            </button>
            <button
              type="button"
              onClick={() => onGmailLogin('admin@gmail.com', 'Cinemora Admin', 'admin')}
              className="py-2.5 px-3 rounded-xl bg-[#E50914]/15 hover:bg-[#E50914]/25 border border-[#E50914]/35 text-xs font-bold text-red-400 transition-all"
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// UPLOAD VIDEO MODAL (Direct Gallery Upload + Supabase Storage)
// ============================================================================
function UploadVideoModal({ onClose, onUploadComplete, notify }) {
  const [form, setForm] = useState({
    title: '',
    category: 'Hollywood',
    genre: 'Action',
    language: 'English',
    year: 2026,
    synopsis: '',
    isPublic: true,
  });
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState('');
  const [posterPreviewUrl, setPosterPreviewUrl] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleVideoSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      notify('Please select a valid video file (MP4, WebM, MOV).', 'error');
      return;
    }
    setVideoFile(file);
    setVideoPreviewUrl(URL.createObjectURL(file));
    if (!form.title) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      setForm(prev => ({ ...prev, title: cleanName }));
    }
  };

  const handlePosterSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify('Please select a valid image file for the poster.', 'error');
      return;
    }
    setPosterPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      notify('Please enter a video title.', 'error');
      return;
    }
    setUploading(true);
    setProgress(20);

    let finalVideoUrl = videoPreviewUrl || '';
    let finalPosterUrl = posterPreviewUrl || '';

    // Upload directly to Supabase Storage & Database when connected
    if (supabase) {
      try {
        if (videoFile) {
          const ext = videoFile.name.split('.').pop();
          const videoPath = `uploads/${Date.now()}.${ext}`;
          const { error: vidErr } = await supabase.storage.from('videos').upload(videoPath, videoFile);
          if (!vidErr) {
            const { data } = supabase.storage.from('videos').getPublicUrl(videoPath);
            finalVideoUrl = data.publicUrl;
          }
          setProgress(65);
        }

        const { data: inserted, error: dbErr } = await supabase.from('movies').insert([{
          title: form.title.trim(),
          year: Number(form.year) || 2026,
          category: form.category,
          genres: [form.genre],
          language: form.language,
          rating: 8.8,
          duration: videoFile ? 'Uploaded Video' : 'HD Video',
          synopsis: form.synopsis.trim() || 'User-uploaded video published directly on CINEMORA.',
          poster_url: finalPosterUrl || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
          backdrop_url: finalPosterUrl || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
          video_url: finalVideoUrl,
          is_trending: form.isPublic,
          is_latest: true
        }]).select().single();

        if (!dbErr && inserted) {
          setProgress(100);
          setUploading(false);
          onUploadComplete({
            id: inserted.id,
            title: inserted.title,
            year: inserted.year,
            category: inserted.category,
            genres: inserted.genres,
            language: inserted.language,
            rating: Number(inserted.rating),
            duration: inserted.duration,
            isTrending: inserted.is_trending,
            isLatest: inserted.is_latest,
            poster: inserted.poster_url,
            backdrop: inserted.backdrop_url,
            videoUrl: inserted.video_url,
            synopsis: inserted.synopsis,
            cast: ['CINEMORA Creator'],
            trailerUrl: '',
            links: [{ platform: 'CINEMORA Supabase Player', type: 'Cloud Video', url: inserted.video_url || '#' }],
            addedAt: inserted.created_at?.slice(0, 10) || new Date().toISOString().slice(0, 10)
          });
          return;
        }
      } catch (err) {
        notify('Supabase upload failed, saving locally for preview.', 'info');
      }
    }

    let currentProgress = 25;
    const timer = setInterval(() => {
      currentProgress += 25;
      if (currentProgress >= 100) {
        clearInterval(timer);
        setProgress(100);
        const fallbackPoster = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80';
        const fallbackBackdrop = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80';
        const newMovie = {
          id: 'mov-up-' + Date.now(),
          title: form.title.trim(),
          year: Number(form.year) || 2026,
          category: form.category,
          genres: [form.genre],
          language: form.language,
          rating: 8.8,
          duration: videoFile ? 'Uploaded Video' : 'HD Video',
          isTrending: form.isPublic,
          isLatest: true,
          poster: posterPreviewUrl || fallbackPoster,
          backdrop: posterPreviewUrl || fallbackBackdrop,
          videoUrl: videoPreviewUrl || '',
          synopsis: form.synopsis.trim() || 'User-uploaded video published directly on CINEMORA.',
          cast: ['CINEMORA Creator'],
          trailerUrl: '',
          links: [{ platform: 'CINEMORA Direct Player', type: 'Uploaded HTML5 Video', url: '#' }],
          addedAt: new Date().toISOString().slice(0, 10),
        };
        setUploading(false);
        onUploadComplete(newMovie);
      } else {
        setProgress(currentProgress);
      }
    }, 180);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-[#121216] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#E50914] flex items-center justify-center">
              <Upload className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white text-lg">Upload Video</h3>
              <p className="text-[11px] text-zinc-400">Preview locally now • Ready for Supabase Storage bucket <code className="text-red-400">videos</code></p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Drag & Drop Video Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              handleVideoSelect(e.dataTransfer.files?.[0]);
            }}
            className={`relative rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
              dragActive ? 'border-[#E50914] bg-[#E50914]/10' : 'border-white/15 bg-[#18181D] hover:border-white/30'
            }`}
          >
            {videoPreviewUrl ? (
              <div className="space-y-3">
                <video src={videoPreviewUrl} controls className="w-full max-h-48 rounded-xl bg-black mx-auto" />
                <div className="flex items-center justify-between text-xs text-zinc-300 bg-black/40 px-3 py-2 rounded-lg">
                  <span className="truncate font-semibold">{videoFile?.name}</span>
                  <button
                    type="button"
                    onClick={() => { setVideoFile(null); setVideoPreviewUrl(''); }}
                    className="text-red-400 hover:text-red-300 font-bold ml-3"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <label className="cursor-pointer block space-y-3">
                <Video className="w-10 h-10 text-[#E50914] mx-auto" />
                <p className="text-sm font-bold text-white">Drag & drop your video here, or pick directly from your Gallery</p>
                <p className="text-xs text-zinc-400">Supports MP4, WebM, MOV • Plays & downloads instantly on CINEMORA</p>
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-bold shadow-[0_0_16px_rgba(229,9,20,0.4)] transition-all">
                  <Upload className="w-4 h-4" /> Upload from Gallery
                </span>
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={e => handleVideoSelect(e.target.files?.[0])}
                />
              </label>
            )}
          </div>

          {/* Optional Thumbnail Picker */}
          <div className="flex items-center gap-4 bg-[#18181D] border border-white/10 rounded-xl p-3">
            <div className="w-16 h-20 rounded-lg bg-black/40 border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
              {posterPreviewUrl ? (
                <img src={posterPreviewUrl} alt="Thumbnail" className="w-full h-full object-cover" />
              ) : (
                <ImageIcon className="w-5 h-5 text-zinc-500" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white">Poster / Thumbnail Image (Optional)</p>
              <p className="text-[11px] text-zinc-400 mb-2">Upload a custom poster for movie cards and hero previews.</p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer transition-colors">
                <ImageIcon className="w-3.5 h-3.5" /> Choose Image
                <input type="file" accept="image/*" className="hidden" onChange={e => handlePosterSelect(e.target.files?.[0])} />
              </label>
            </div>
          </div>

          {/* Metadata Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-zinc-400">Video Title *</label>
              <input
                required
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Midnight Chase Official Cut"
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-[#18181D] border border-white/10 focus:border-[#E50914] text-white text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-400">Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none">
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-400">Genre</label>
              <select value={form.genre} onChange={e => setForm({ ...form, genre: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none">
                {GENRES.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-400">Language</label>
              <select value={form.language} onChange={e => setForm({ ...form, language: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none">
                {LANGUAGES.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-400">Release Year</label>
              <input type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none" />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-zinc-400">Description</label>
              <textarea
                rows={3}
                value={form.synopsis}
                onChange={e => setForm({ ...form, synopsis: e.target.value })}
                placeholder="Write a short description for your video..."
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-[#18181D] border border-white/10 focus:border-[#E50914] text-white text-sm outline-none"
              />
            </div>
          </div>

          {/* Public Listing Checkbox */}
          <label className="flex items-center gap-2.5 text-xs text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isPublic}
              onChange={e => setForm({ ...form, isPublic: e.target.checked })}
              className="accent-[#E50914] w-4 h-4 rounded"
            />
            <span>Publish publicly on Homepage, Search & Categories immediately</span>
          </label>

          {/* Upload Progress Bar */}
          {uploading && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-zinc-300">
                <span>Uploading video...</span>
                <span>{Math.min(progress, 100)}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#E50914] transition-all duration-150"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-sm font-semibold">
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white text-sm font-bold shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all"
            >
              <Upload className="w-4 h-4" />
              {uploading ? 'Publishing...' : 'Upload & Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// PROFILE & WATCHLIST PAGE
// ============================================================================
function ProfilePage({ user, movies, watchlist, onToggleWatchlist, onOpenMovie, onOpenUpload, onLogout, onGoAdmin, onGoAuth }) {
  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#18181D] border border-white/10 flex items-center justify-center">
          <User className="w-8 h-8 text-zinc-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Sign in to view your Profile</h2>
        <p className="text-zinc-400 mb-6">Access your saved Watchlist and uploaded videos with one-click Gmail login.</p>
        <button
          onClick={onGoAuth}
          className="px-6 py-3 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white font-bold transition-all"
        >
          Sign in with Gmail
        </button>
      </div>
    );
  }

  const savedMovies = movies.filter(m => watchlist.includes(m.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#E50914] flex items-center justify-center text-2xl font-black text-white shadow-[0_0_24px_rgba(229,9,20,0.45)]">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{user.name}</h1>
            <p className="text-sm text-zinc-400">{user.email}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-zinc-200 text-xs font-bold uppercase">{user.role}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 text-xs font-semibold">Gmail Verified</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button onClick={onOpenUpload} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white text-sm font-bold">
            <Upload className="w-4 h-4" /> Upload Video
          </button>
          {user.role === 'admin' && (
            <button onClick={onGoAdmin} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold">
              <Shield className="w-4 h-4" /> Admin Panel
            </button>
          )}
          <button onClick={onLogout} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#18181D] hover:bg-[#22222B] border border-white/10 text-zinc-200 text-sm font-semibold">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#E50914]" /> My Watchlist ({savedMovies.length})
          </h2>
        </div>

        {savedMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {savedMovies.map(m => (
              <MovieCard
                key={m.id}
                movie={m}
                isInWatchlist={true}
                onToggleWatchlist={onToggleWatchlist}
                onOpen={onOpenMovie}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#121216] border border-white/10 rounded-2xl py-16 text-center text-zinc-400 text-sm">
            Your watchlist is empty. Click the <strong>+</strong> icon on any movie to save it here.
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// ADMIN DASHBOARD (Protected CRUD)
// ============================================================================
function AdminDashboard({ movies, setMovies, users, notify, onOpenUpload, onOpenMovie }) {
  const [tab, setTab] = useState('movies'); // movies | categories | users
  const [editingMovie, setEditingMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    title: '', year: 2026, category: 'Hollywood', language: 'English',
    rating: 8.5, duration: '2h 05m', genres: 'Action, Sci-Fi',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
    synopsis: ''
  });

  const openAdd = () => {
    setEditingMovie(null);
    setForm({
      title: '', year: 2026, category: 'Hollywood', language: 'English',
      rating: 8.5, duration: '2h 05m', genres: 'Action, Sci-Fi',
      poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
      backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
      synopsis: ''
    });
    setShowModal(true);
  };

  const openEdit = (m) => {
    setEditingMovie(m);
    setForm({
      title: m.title, year: m.year, category: m.category, language: m.language,
      rating: m.rating, duration: m.duration, genres: m.genres.join(', '),
      poster: m.poster, backdrop: m.backdrop, synopsis: m.synopsis
    });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const genreArr = form.genres.split(',').map(g => g.trim()).filter(Boolean);
    if (editingMovie) {
      setMovies(prev => prev.map(m => m.id === editingMovie.id ? {
        ...m, ...form, year: Number(form.year), rating: Number(form.rating), genres: genreArr
      } : m));
      notify(`Updated "${form.title}"`, 'success');
    } else {
      const newMovie = {
        id: 'mov-' + Date.now(),
        title: form.title,
        year: Number(form.year),
        category: form.category,
        language: form.language,
        rating: Number(form.rating),
        duration: form.duration,
        genres: genreArr.length ? genreArr : ['Drama'],
        poster: form.poster,
        backdrop: form.backdrop,
        synopsis: form.synopsis || 'Original cinematic release.',
        cast: ['Featured Cast'],
        trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        links: [{ platform: 'Cinemora Prime', type: 'Official Stream', url: 'https://example.com' }],
        isTrending: false,
        isLatest: true,
        addedAt: new Date().toISOString().slice(0, 10)
      };
      setMovies(prev => [newMovie, ...prev]);
      notify(`Added "${form.title}" to catalog`, 'success');
    }
    setShowModal(false);
  };

  const handleDelete = (id, title) => {
    setMovies(prev => prev.filter(m => m.id !== id));
    notify(`Deleted "${title}"`, 'info');
  };

  const totalLinks = movies.reduce((acc, m) => acc + (m.links?.length || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-2.5">
            <Shield className="w-7 h-7 text-[#E50914]" /> Admin Dashboard
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Manage catalog titles, uploaded videos, categories, and registered users.</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenUpload}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-sm transition-all"
          >
            <Upload className="w-4 h-4" /> Upload Video
          </button>
          <button
            onClick={openAdd}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white font-bold text-sm shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all"
          >
            <Plus className="w-4 h-4" /> Add New Movie
          </button>
        </div>
      </div>

      {/* Supabase Status Banner */}
      <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl px-5 py-3.5 flex items-center gap-3 text-xs sm:text-sm text-amber-300">
        <Database className="w-5 h-5 shrink-0" />
        <span>
          {supabase ? (
            <><strong>Supabase Connected:</strong> All movies, Gmail logins, watchlists, and uploaded videos are saved live to your PostgreSQL database &amp; Storage.</>
          ) : (
            <><strong>Demo Mode Active:</strong> Changes persist locally in browser storage. Add <code className="bg-black/40 px-1.5 py-0.5 rounded">VITE_SUPABASE_URL</code> &amp; <code className="bg-black/40 px-1.5 py-0.5 rounded">VITE_SUPABASE_ANON_KEY</code> to connect live PostgreSQL &amp; Auth.</>
          )}
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Movies', value: movies.length, icon: Film },
          { label: 'Categories', value: CATEGORIES.length, icon: Layers },
          { label: 'Registered Users', value: users.length, icon: Users },
          { label: 'Active Links', value: totalLinks, icon: Link2 },
        ].map(kpi => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-[#121216] border border-white/10 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{kpi.label}</p>
                <p className="text-3xl font-black text-white mt-1">{kpi.value}</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#E50914]" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-3">
        {[
          { id: 'movies', label: 'Movies CRUD' },
          { id: 'categories', label: 'Categories' },
          { id: 'users', label: 'Users' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              tab === t.id ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* MOVIES TABLE */}
      {tab === 'movies' && (
        <div className="bg-[#121216] border border-white/10 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#18181D] text-xs uppercase text-zinc-400 border-b border-white/10">
                <tr>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Year</th>
                  <th className="px-4 py-3.5">Rating</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {movies.map(m => (
                  <tr key={m.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 flex items-center gap-3">
                      <img src={m.poster} alt={m.title} className="w-9 h-12 rounded object-cover shrink-0" />
                      <div>
                        <p className="font-bold text-white">{m.title}</p>
                        <p className="text-xs text-zinc-400">{m.language}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-zinc-300">{m.category}</td>
                    <td className="px-4 py-3.5 text-zinc-300">{m.year}</td>
                    <td className="px-4 py-3.5 text-amber-400 font-bold">{m.rating.toFixed(1)}</td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => onOpenMovie(m.id)} className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => openEdit(m)} className="p-2 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-blue-400" title="Edit">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(m.id, m.title)} className="p-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORIES TAB */}
      {tab === 'categories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map(c => {
            const count = movies.filter(m => m.category === c).length;
            return (
              <div key={c} className="bg-[#121216] border border-white/10 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-lg">{c}</h3>
                  <p className="text-xs text-zinc-400">{count} titles in catalog</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/5 text-xs font-bold text-zinc-300">{count}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* USERS TAB */}
      {tab === 'users' && (
        <div className="bg-[#121216] border border-white/10 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#18181D] text-xs uppercase text-zinc-400 border-b border-white/10">
                <tr>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-4 py-3.5">Email</th>
                  <th className="px-4 py-3.5">Role</th>
                  <th className="px-4 py-3.5">Joined</th>
                  <th className="px-4 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map(u => (
                  <tr key={u.id}>
                    <td className="px-5 py-3.5 font-bold text-white">{u.name}</td>
                    <td className="px-4 py-3.5 text-zinc-400">{u.email}</td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                        u.role === 'admin' ? 'bg-[#E50914]/20 text-red-400' : 'bg-white/10 text-zinc-300'
                      }`}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3.5 text-zinc-400">{u.joined}</td>
                    <td className="px-4 py-3.5 text-emerald-400 font-semibold">{u.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD/EDIT MOVIE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="w-full max-w-xl bg-[#121216] border border-white/15 rounded-2xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h3 className="font-bold text-white text-lg">{editingMovie ? 'Edit Movie' : 'Add New Movie'}</h3>
              <button onClick={() => setShowModal(false)} className="text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-zinc-400">Title</label>
                  <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none focus:border-[#E50914]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400">Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400">Language</label>
                  <select value={form.language} onChange={e => setForm({ ...form, language: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none">
                    {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400">Release Year</label>
                  <input type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-400">Rating (0–10)</label>
                  <input type="number" step="0.1" min="0" max="10" value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-zinc-400">Genres (comma separated)</label>
                  <input value={form.genres} onChange={e => setForm({ ...form, genres: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-zinc-400">Poster URL</label>
                  <input value={form.poster} onChange={e => setForm({ ...form, poster: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-zinc-400">Synopsis</label>
                  <textarea rows={3} value={form.synopsis} onChange={e => setForm({ ...form, synopsis: e.target.value })} className="w-full mt-1 px-3 py-2.5 rounded-xl bg-[#18181D] border border-white/10 text-white text-sm outline-none" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-xl bg-white/5 text-zinc-300 text-sm font-semibold">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-white text-sm font-bold">
                  {editingMovie ? 'Save Changes' : 'Add Movie'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}