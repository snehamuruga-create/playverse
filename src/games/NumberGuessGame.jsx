import React, { useState } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

export default function NumberGuessGame() {
  const { awardXP } = usePlayverse()
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1)
  const [guess, setGuess] = useState('')
  const [history, setHistory] = useState([])
  const [won, setWon] = useState(false)

  const handleGuess = (e) => {
    e.preventDefault()
    if (won) return
    const num = parseInt(guess, 10)
    if (Number.isNaN(num) || num < 1 || num > 100) return

    let hint = 'Exact Match!'
    if (num < target) hint = target - num <= 8 ? 'Slightly Low (Hot!)' : 'Too Low'
    if (num > target) hint = num - target <= 8 ? 'Slightly High (Hot!)' : 'Too High'

    const nextHistory = [{ num, hint }, ...history]
    setHistory(nextHistory)
    setGuess('')

    if (num === target) {
      setWon(true)
      const xp = Math.max(25, 65 - nextHistory.length * 5)
      awardXP(xp, `Cracked Codebreaker 100 in ${nextHistory.length} tries`, {
        isArcade: true,
        arcadeId: 'number-guess',
      })
    }
  }

  const reset = () => {
    setTarget(Math.floor(Math.random() * 100) + 1)
    setGuess('')
    setHistory([])
    setWon(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          Guess the encrypted number between 1 and 100. Fewer attempts = higher XP!
        </p>
        <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
          Tries: {history.length}
        </span>
      </div>

      <form onSubmit={handleGuess} className="flex gap-2">
        <input
          type="number"
          min={1}
          max={100}
          disabled={won}
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Enter 1 – 100"
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm font-mono focus:outline-none focus:border-cyan-400"
        />
        <button
          type="submit"
          disabled={won}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold flex items-center gap-1.5 glow-btn disabled:opacity-50"
        >
          <Send className="w-4 h-4" /> Probe
        </button>
      </form>

      {won && (
        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-sm font-semibold text-center">
          🔓 Decrypted! The code was {target}. Solved in {history.length} attempts!
        </div>
      )}

      <div className="max-h-48 overflow-y-auto space-y-2">
        {history.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs"
          >
            <span className="font-mono font-bold text-white">#{history.length - idx}: {item.num}</span>
            <span
              className={
                item.num === target
                  ? 'text-emerald-400 font-semibold'
                  : item.hint.includes('Hot')
                  ? 'text-amber-300'
                  : 'text-slate-400'
              }
            >
              {item.hint}
            </span>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          onClick={reset}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> New Code
        </button>
      </div>
    </div>
  )
}
