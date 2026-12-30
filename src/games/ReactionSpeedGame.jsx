import React, { useState, useRef, useEffect } from 'react'
import { RotateCcw, Zap } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

export default function ReactionSpeedGame() {
  const { awardXP, unlockAchievement } = usePlayverse()
  const [phase, setPhase] = useState('idle') // 'idle' | 'waiting' | 'ready' | 'early' | 'done'
  const [times, setTimes] = useState([])
  const startTimeRef = useRef(0)
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  const startRound = () => {
    clearTimeout(timeoutRef.current)
    setPhase('waiting')
    const delay = 1400 + Math.random() * 2400
    timeoutRef.current = setTimeout(() => {
      startTimeRef.current = performance.now()
      setPhase('ready')
    }, delay)
  }

  const handlePadClick = () => {
    if (phase === 'idle' || phase === 'early') {
      startRound()
      return
    }
    if (phase === 'waiting') {
      clearTimeout(timeoutRef.current)
      setPhase('early')
      return
    }
    if (phase === 'ready') {
      const elapsed = Math.round(performance.now() - startTimeRef.current)
      const nextTimes = [...times, elapsed]
      setTimes(nextTimes)

      if (nextTimes.length >= 5) {
        setPhase('done')
        const avg = Math.round(nextTimes.reduce((a, b) => a + b, 0) / nextTimes.length)
        awardXP(avg < 250 ? 65 : 45, `Reaction Speed Avg: ${avg}ms`, {
          isArcade: true,
          arcadeId: 'reaction',
        })
        if (avg < 250) {
          unlockAchievement('lightning-reflex')
        }
      } else {
        setPhase('idle')
      }
    }
  }

  const reset = () => {
    clearTimeout(timeoutRef.current)
    setPhase('idle')
    setTimes([])
  }

  const avgMs = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-400">
          Complete 5 reflex rounds. Click immediately when the pad turns electric cyan!
        </p>
        <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
          Round {Math.min(times.length + 1, 5)} / 5
        </span>
      </div>

      <button
        onClick={handlePadClick}
        className={`w-full h-52 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 font-display font-bold text-lg select-none ${
          phase === 'waiting'
            ? 'bg-rose-950/60 border-rose-500/60 text-rose-200'
            : phase === 'ready'
            ? 'bg-cyan-500 border-cyan-300 text-slate-950 shadow-[0_0_40px_rgba(6,182,212,0.7)]'
            : phase === 'early'
            ? 'bg-amber-950/60 border-amber-500/60 text-amber-200'
            : 'bg-slate-900/90 border-slate-700 hover:border-cyan-400/60 text-white'
        }`}
      >
        <Zap className="w-8 h-8" />
        {phase === 'idle' && (times.length === 0 ? 'Click to Start Round 1' : `Last: ${times[times.length - 1]}ms — Click for Next`)}
        {phase === 'waiting' && 'Wait for Cyan...'}
        {phase === 'ready' && 'CLICK NOW!'}
        {phase === 'early' && 'Too Early! Click to Retry'}
        {phase === 'done' && `Complete! Average: ${avgMs}ms`}
      </button>

      {times.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {times.map((t, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
            >
              R{i + 1}: {t}ms
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-slate-400">
          {avgMs && avgMs < 250 ? '⚡ Sub-250ms Cyborg Reflexes!' : 'Beat 250ms average for an Epic achievement'}
        </span>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
    </div>
  )
}
