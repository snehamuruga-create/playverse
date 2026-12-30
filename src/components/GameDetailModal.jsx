import React from 'react'
import { X, Star, Users, Calendar, Heart, Gamepad2 } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'
import GameArtwork from './GameArtwork'

export default function GameDetailModal() {
  const { selectedGameModal, setSelectedGameModal, favorites, toggleFavorite, setActivePage } =
    usePlayverse()

  if (!selectedGameModal) return null

  const game = selectedGameModal
  const isFav = favorites.includes(game.id)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#0d1224] border border-cyan-500/30 overflow-hidden shadow-2xl">
        <button
          onClick={() => setSelectedGameModal(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
          aria-label="Close game details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="h-56 sm:h-64 relative">
          <GameArtwork artKey={game.artKey} imageUrl={game.imageUrl} alt={game.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 mb-2">
                {game.genre} • Demo Catalog
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">{game.title}</h2>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <Star className="w-4 h-4 fill-amber-400" /> {game.rating}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-cyan-400" /> {game.playersCount.toLocaleString()} players
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-purple-400" /> {game.releaseDate}
            </span>
            <span className="text-slate-400">by {game.studio}</span>
          </div>

          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">{game.description}</p>

          <div className="flex flex-wrap gap-2">
            {game.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/70 text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                setSelectedGameModal(null)
                setActivePage('arcade')
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm flex items-center justify-center gap-2 glow-btn"
            >
              <Gamepad2 className="w-4 h-4" />
              Play in Arcade
            </button>
            <button
              onClick={() => toggleFavorite(game.id, game.title)}
              className={`px-4 py-2.5 rounded-xl border text-sm font-medium flex items-center gap-2 transition ${
                isFav
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                  : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-cyan-400/50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-400 text-rose-400' : ''}`} />
              {isFav ? 'Saved' : 'Add to Favorites'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
