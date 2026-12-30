import React, { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

const CHOICES = [
  { id: 'rock', label: 'Rock', emoji: '🪨' },
  { id: 'paper', label: 'Paper', emoji: '📄' },
  { id: 'scissors', label: 'Scissors', emoji: '✂️' },
]

function getOutcome(player, bot) {
  if (player === bot) return 'draw'
  if (
    (player === 'rock' && bot === 'scissors') ||
    (player === 'paper' && bot === 'rock') ||
    (player === 'scissors' && bot === 'paper')
  ) {
    return 'win'
  }
  return 'lose'
}

export default function RockPaperScissorsGame() {
  const { awardXP } = usePlayverse()
  const [playerScore, setPlayerScore] = useState(0)
  const [botScore, setBotScore] = useState(0)
  const [lastRound, setLastRound] = useState(null)
  const [seriesOver, setSeriesOver] = useState(false)

  const playRound = (choiceId) => {
    if (seriesOver) return
    const botChoice = CHOICES[Math.floor(Math.random() * 3)].id
    const outcome = getOutcome(choiceId, botChoice)

    let nextP = playerScore
    let nextB = botScore
    if (outcome === 'win') nextP += 1
    if (outcome === 'lose') nextB += 1

    setPlayerScore(nextP)
    setBotScore(nextB)
    setLastRound({ player: choiceId, bot: botChoice, outcome })

    if (nextP === 3 || nextB === 3) {
      setSeriesOver(true)
      const won = nextP === 3
      awardXP(won ? 40 : 15, won ? 'Won Rock Paper Scissors Series' : 'Completed RPS Series', {
        isArcade: true,
        arcadeId: 'rps',
      })
    }
  }

  const reset = () => {
    setPlayerScore(0)
    setBotScore(0)
    setLastRound(null)
    setSeriesOver(false)
  }

  return (
    <div className="space-y-5">
      <p className="text-xs text-slate-400">
        First to 3 points wins the Best-of-5 series against the Playverse Bot (+40 XP on victory).
      </p>

      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-cyan-500/30">
          <span className="text-xs text-cyan-300 block">You</span>
          <span className="text-3xl font-bold font-mono text-white">{playerScore}</span>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/30">
          <span className="text-xs text-purple-300 block">Playverse Bot</span>
          <span className="text-3xl font-bold font-mono text-white">{botScore}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {CHOICES.map((c) => (
          <button
            key={c.id}
            disabled={seriesOver}
            onClick={() => playRound(c.id)}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-400/60 hover:-translate-y-0.5 transition flex flex-col items-center gap-2 disabled:opacity-50"
          >
            <span className="text-3xl">{c.emoji}</span>
            <span className="text-xs font-semibold text-white">{c.label}</span>
          </button>
        ))}
      </div>

      {lastRound && (
        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-center space-y-1">
          <p className="text-xs text-slate-400">
            You chose <strong className="text-white uppercase">{lastRound.player}</strong> • Bot chose{' '}
            <strong className="text-white uppercase">{lastRound.bot}</strong>
          </p>
          <p
            className={`text-sm font-bold ${
              lastRound.outcome === 'win'
                ? 'text-emerald-400'
                : lastRound.outcome === 'lose'
                ? 'text-rose-400'
                : 'text-amber-300'
            }`}
          >
            {lastRound.outcome === 'win'
              ? 'Round Won!'
              : lastRound.outcome === 'lose'
              ? 'Bot Scored!'
              : 'Draw Round!'}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <span className="text-sm font-semibold text-white">
          {seriesOver ? (playerScore === 3 ? '🏆 You won the series!' : '🤖 Bot won the series!') : 'Pick your move'}
        </span>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> New Series
        </button>
      </div>
    </div>
  )
}
