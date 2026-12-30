import React, { useState } from 'react'
import { Gamepad2, Sparkles } from 'lucide-react'
import { ARCADE_GAMES_META } from '../data/demoData'
import TicTacToeGame from '../games/TicTacToeGame'
import SnakeGame from '../games/SnakeGame'
import RockPaperScissorsGame from '../games/RockPaperScissorsGame'
import MemoryMatchGame from '../games/MemoryMatchGame'
import NumberGuessGame from '../games/NumberGuessGame'
import ReactionSpeedGame from '../games/ReactionSpeedGame'

const GAME_COMPONENTS = {
  'tic-tac-toe': TicTacToeGame,
  snake: SnakeGame,
  rps: RockPaperScissorsGame,
  memory: MemoryMatchGame,
  'number-guess': NumberGuessGame,
  reaction: ReactionSpeedGame,
}

export default function ArcadePage() {
  const [selectedId, setSelectedId] = useState('tic-tac-toe')
  const activeMeta = ARCADE_GAMES_META.find((g) => g.id === selectedId) || ARCADE_GAMES_META[0]
  const ActiveGame = GAME_COMPONENTS[selectedId] || TicTacToeGame

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
          Browser Arcade • Instant Play
        </span>
        <h1 className="text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
          <Gamepad2 className="w-7 h-7 text-cyan-400" /> PLAYVERSE Arcade
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          6 playable browser mini-games. Every completed match awards XP and progresses Daily Challenges.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Game Selector */}
        <div className="lg:col-span-4 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
          {ARCADE_GAMES_META.map((g) => {
            const active = g.id === selectedId
            return (
              <button
                key={g.id}
                onClick={() => setSelectedId(g.id)}
                className={`p-4 rounded-2xl text-left border transition-all ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/15 border-cyan-400/50 shadow-[0_0_24px_rgba(6,182,212,0.16)]'
                    : 'bg-slate-900/75 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-semibold text-sm text-white">{g.title}</h2>
                  <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/15 px-2 py-0.5 rounded-md">
                    +{g.xpReward} XP
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{g.subtitle}</p>
              </button>
            )
          })}
        </div>

        {/* Active Game Arena */}
        <div className="lg:col-span-8 pv-card rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
            <div>
              <span className="text-[11px] font-semibold text-purple-300 uppercase tracking-wider">
                {activeMeta.difficulty} Mode
              </span>
              <h2 className="text-2xl font-bold text-white">{activeMeta.title}</h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" /> Up to +{activeMeta.xpReward} XP
            </span>
          </div>

          <ActiveGame />
        </div>
      </div>
    </div>
  )
}
