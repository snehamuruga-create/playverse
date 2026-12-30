import React, { useState, useEffect } from 'react'
import {
  RotateCcw,
  Cpu,
  Flame,
  Zap,
  Shield,
  Rocket,
  Crown,
  Compass,
  Sparkles,
} from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

const ICONS = [
  { id: 'cpu', Icon: Cpu, color: 'text-cyan-400' },
  { id: 'flame', Icon: Flame, color: 'text-orange-400' },
  { id: 'zap', Icon: Zap, color: 'text-amber-300' },
  { id: 'shield', Icon: Shield, color: 'text-blue-400' },
  { id: 'rocket', Icon: Rocket, color: 'text-purple-400' },
  { id: 'crown', Icon: Crown, color: 'text-yellow-300' },
  { id: 'compass', Icon: Compass, color: 'text-emerald-400' },
  { id: 'sparkles', Icon: Sparkles, color: 'text-pink-400' },
]

function buildDeck() {
  return [...ICONS, ...ICONS]
    .map((item, idx) => ({ ...item, uid: `${item.id}-${idx}`, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
}

export default function MemoryMatchGame() {
  const { awardXP } = usePlayverse()
  const [deck, setDeck] = useState(buildDeck)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [locked, setLocked] = useState(false)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    if (matched.length === ICONS.length && !completed) {
      setCompleted(true)
      const bonus = Math.max(40, 95 - moves * 2)
      awardXP(bonus, `Cleared Memory Matrix in ${moves} moves`, {
        isArcade: true,
        arcadeId: 'memory',
      })
    }
  }, [matched.length, completed, moves, awardXP])

  const handleFlip = (index) => {
    if (locked || flipped.includes(index) || matched.includes(deck[index].id)) return
    const nextFlipped = [...flipped, index]
    setFlipped(nextFlipped)

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1)
      const [a, b] = nextFlipped
      if (deck[a].id === deck[b].id) {
        setMatched((prev) => [...prev, deck[a].id])
        setFlipped([])
      } else {
        setLocked(true)
        setTimeout(() => {
          setFlipped([])
          setLocked(false)
        }, 650)
      }
    }
  }

  const reset = () => {
    setDeck(buildDeck())
    setFlipped([])
    setMatched([])
    setMoves(0)
    setLocked(false)
    setCompleted(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          Flip cards to match all 8 cyber-icon pairs in as few moves as possible.
        </p>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300">
            Moves: {moves}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-purple-300">
            Pairs: {matched.length}/{ICONS.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2.5 max-w-sm mx-auto">
        {deck.map((card, idx) => {
          const isOpen = flipped.includes(idx) || matched.includes(card.id)
          const IconComp = card.Icon
          return (
            <button
              key={card.uid}
              onClick={() => handleFlip(idx)}
              className={`h-20 rounded-xl border transition-all duration-200 flex items-center justify-center ${
                matched.includes(card.id)
                  ? 'bg-emerald-500/15 border-emerald-400/50'
                  : isOpen
                  ? 'bg-slate-800 border-cyan-400/60'
                  : 'bg-slate-900/90 border-slate-800 hover:border-cyan-500/40'
              }`}
            >
              {isOpen ? (
                <IconComp className={`w-7 h-7 ${card.color}`} />
              ) : (
                <span className="text-slate-600 font-mono text-sm">?</span>
              )}
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-semibold text-white">
          {completed ? `🎉 Matrix Cleared in ${moves} moves!` : 'Find all matching pairs'}
        </span>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Restart
        </button>
      </div>
    </div>
  )
}
