import React from 'react'
import { Heart, Compass } from 'lucide-react'
import { DEMO_GAMES } from '../data/demoData'
import { usePlayverse } from '../context/PlayverseContext'
import GameCard from '../components/GameCard'
import ProtectedGate from '../components/ProtectedGate'

export default function FavoritesPage() {
  const { favorites, setActivePage } = usePlayverse()
  const savedGames = DEMO_GAMES.filter((g) => favorites.includes(g.id))

  return (
    <ProtectedGate
      title="Your Saved Games Vault"
      description="Sign in to view, manage, and sync your bookmarked PLAYVERSE games."
    >
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider">
              Personal Vault
            </span>
            <h1 className="text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
              <Heart className="w-7 h-7 text-rose-400 fill-rose-400" /> Favorite Games
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {savedGames.length} {savedGames.length === 1 ? 'game' : 'games'} saved in your collection.
            </p>
          </div>
          <button
            onClick={() => setActivePage('explore')}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400/50 text-xs font-medium text-slate-200 flex items-center gap-2 w-fit"
          >
            <Compass className="w-4 h-4 text-cyan-400" /> Discover More Games
          </button>
        </div>

        {savedGames.length === 0 ? (
          <div className="pv-card rounded-3xl p-12 text-center space-y-4">
            <Heart className="w-10 h-10 text-slate-600 mx-auto" />
            <h2 className="text-xl font-bold text-white">No Favorites Yet</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Bookmark games from Explore or Home to build your personal Playverse library.
            </p>
            <button
              onClick={() => setActivePage('explore')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm glow-btn"
            >
              Browse Explore
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </div>
    </ProtectedGate>
  )
}
