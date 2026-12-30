import React from 'react'
import { Heart, Star, Users } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'
import GameArtwork from './GameArtwork'

export default function GameCard({ game }) {
  const { favorites, toggleFavorite, setSelectedGameModal } = usePlayverse()
  const isFav = favorites.includes(game.id)

  return (
    <article className="pv-card rounded-2xl overflow-hidden flex flex-col group">
      <div
        onClick={() => setSelectedGameModal(game)}
        className="relative h-44 overflow-hidden cursor-pointer"
      >
        <GameArtwork
          artKey={game.artKey}
          imageUrl={game.imageUrl}
          alt={game.title}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1f] via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-950/80 border border-cyan-400/30 text-cyan-300 backdrop-blur-md">
            {game.genre}
          </span>
          {game.trending && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-600/80 text-white backdrop-blur-md">
              Trending
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(game.id, game.title)
          }}
          aria-label={isFav ? `Remove ${game.title} from favorites` : `Save ${game.title} to favorites`}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition ${
            isFav
              ? 'bg-rose-500/25 border-rose-400/50 text-rose-300'
              : 'bg-slate-950/70 border-slate-700/70 text-slate-300 hover:text-white hover:border-cyan-400/50'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-400 text-rose-400' : ''}`} />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3
            onClick={() => setSelectedGameModal(game)}
            className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition cursor-pointer"
          >
            {game.title}
          </h3>
          <p className="text-xs text-slate-400 mt-1 line-clamp-2">{game.description}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-300">
          <span className="flex items-center gap-1 text-amber-400 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400" /> {game.rating}
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            {(game.playersCount / 1000).toFixed(1)}k
          </span>
          <button
            onClick={() => setSelectedGameModal(game)}
            className="text-cyan-300 hover:text-cyan-200 font-medium"
          >
            Details →
          </button>
        </div>
      </div>
    </article>
  )
}
