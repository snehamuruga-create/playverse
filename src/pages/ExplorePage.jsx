import React, { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, Flame, Clock } from 'lucide-react'
import { DEMO_GAMES, GAME_GENRES } from '../data/demoData'
import { usePlayverse } from '../context/PlayverseContext'
import GameCard from '../components/GameCard'

export default function ExplorePage() {
  const { globalSearch, setGlobalSearch } = usePlayverse()
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const [quickFilter, setQuickFilter] = useState('all') // 'all' | 'trending' | 'recent'

  const filteredGames = useMemo(() => {
    const q = globalSearch.trim().toLowerCase()
    return DEMO_GAMES.filter((g) => {
      const matchesGenre = selectedGenre === 'All' || g.genre === selectedGenre
      const matchesQuick =
        quickFilter === 'all' ||
        (quickFilter === 'trending' && g.trending) ||
        (quickFilter === 'recent' && g.recent)
      const matchesSearch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q))
      return matchesGenre && matchesQuick && matchesSearch
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'recent') return b.releaseDate.localeCompare(a.releaseDate)
      return b.playersCount - a.playersCount
    })
  }, [globalSearch, selectedGenre, sortBy, quickFilter])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
            Game Discovery • Demo Catalog
          </span>
          <h1 className="text-3xl font-bold text-white mt-1">Explore Games</h1>
          <p className="text-sm text-slate-400 mt-1">
            Filter across 9 genres, sort by rating or popularity, and bookmark your favorites.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setQuickFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
              quickFilter === 'all'
                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Titles
          </button>
          <button
            onClick={() => setQuickFilter('trending')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition ${
              quickFilter === 'trending'
                ? 'bg-purple-500/20 border-purple-400/50 text-purple-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5" /> Trending
          </button>
          <button
            onClick={() => setQuickFilter('recent')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition ${
              quickFilter === 'recent'
                ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" /> Recently Released
          </button>
        </div>
      </div>

      {/* Search & Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Filter by game title, genre, or tag..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort games"
            className="px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-cyan-400"
          >
            <option value="popular">Sort: Most Popular</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="recent">Sort: Release Date</option>
          </select>
        </div>
      </div>

      {/* Genre Pills */}
      <div className="flex flex-wrap gap-2">
        {GAME_GENRES.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition border ${
              selectedGenre === genre
                ? 'bg-gradient-to-r from-cyan-500/25 to-purple-500/25 border-cyan-400/50 text-white'
                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Results */}
      {filteredGames.length === 0 ? (
        <div className="pv-card rounded-2xl p-12 text-center space-y-3">
          <p className="text-lg font-semibold text-white">No games matched your filters</p>
          <p className="text-sm text-slate-400">Try clearing your search or selecting "All" genres.</p>
          <button
            onClick={() => {
              setGlobalSearch('')
              setSelectedGenre('All')
              setQuickFilter('all')
            }}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  )
}
