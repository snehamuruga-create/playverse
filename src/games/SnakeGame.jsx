import React, { useState, useEffect, useCallback } from 'react'
import { Play, Pause, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

const GRID_SIZE = 16
const INITIAL_SNAKE = [
  { x: 8, y: 8 },
  { x: 7, y: 8 },
]

function randomFood(snake) {
  let pos
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (snake.some((s) => s.x === pos.x && s.y === pos.y))
  return pos
}

export default function SnakeGame() {
  const { awardXP } = usePlayverse()
  const [snake, setSnake] = useState(INITIAL_SNAKE)
  const [dir, setDir] = useState({ x: 1, y: 0 })
  const [food, setFood] = useState({ x: 12, y: 8 })
  const [running, setRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)

  const resetGame = () => {
    setSnake(INITIAL_SNAKE)
    setDir({ x: 1, y: 0 })
    setFood(randomFood(INITIAL_SNAKE))
    setScore(0)
    setGameOver(false)
    setRunning(true)
  }

  const changeDir = useCallback(
    (nx, ny) => {
      setDir((prev) => {
        if (prev.x === -nx && prev.y === -ny) return prev
        return { x: nx, y: ny }
      })
    },
    []
  )

  useEffect(() => {
    const handleKey = (e) => {
      if (!running) return
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
      }
      if (e.key === 'ArrowUp' || e.key === 'w') changeDir(0, -1)
      if (e.key === 'ArrowDown' || e.key === 's') changeDir(0, 1)
      if (e.key === 'ArrowLeft' || e.key === 'a') changeDir(-1, 0)
      if (e.key === 'ArrowRight' || e.key === 'd') changeDir(1, 0)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [running, changeDir])

  useEffect(() => {
    if (!running || gameOver) return
    const speed = Math.max(85, 175 - score * 4)
    const timer = setInterval(() => {
      setSnake((prev) => {
        const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y }
        const hitWall =
          head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE
        const hitSelf = prev.some((seg) => seg.x === head.x && seg.y === head.y)

        if (hitWall || hitSelf) {
          setRunning(false)
          setGameOver(true)
          const earned = Math.max(15, Math.min(80, 15 + score * 5))
          awardXP(earned, `Neon Snake run (Score: ${score})`, {
            isArcade: true,
            arcadeId: 'snake',
          })
          return prev
        }

        const ate = head.x === food.x && head.y === food.y
        const nextSnake = ate ? [head, ...prev] : [head, ...prev.slice(0, -1)]
        if (ate) {
          setScore((s) => {
            const ns = s + 1
            setBestScore((b) => Math.max(b, ns))
            return ns
          })
          setFood(randomFood(nextSnake))
        }
        return nextSnake
      })
    }, speed)
    return () => clearInterval(timer)
  }, [running, gameOver, dir, food, score, awardXP])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          Use Arrow Keys / WASD (or touch buttons below) to collect glowing orbs.
        </p>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300">
            Score: {score}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-purple-300">
            Best: {bestScore}
          </span>
        </div>
      </div>

      {/* Board */}
      <div
        className="mx-auto bg-slate-950 border border-cyan-500/30 rounded-2xl p-2 grid gap-0.5 max-w-[340px] aspect-square"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE
          const y = Math.floor(i / GRID_SIZE)
          const isHead = snake[0].x === x && snake[0].y === y
          const isBody = !isHead && snake.some((s) => s.x === x && s.y === y)
          const isFood = food.x === x && food.y === y
          return (
            <div
              key={i}
              className={`rounded-sm ${
                isHead
                  ? 'bg-cyan-300 shadow-[0_0_8px_#22d3ee]'
                  : isBody
                  ? 'bg-cyan-500/70'
                  : isFood
                  ? 'bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]'
                  : 'bg-slate-900/60'
              }`}
            />
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex items-center gap-2">
          {!running && !gameOver && (
            <button
              onClick={() => setRunning(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold flex items-center gap-1.5 glow-btn"
            >
              <Play className="w-3.5 h-3.5" /> Start
            </button>
          )}
          {running && (
            <button
              onClick={() => setRunning(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Pause className="w-3.5 h-3.5" /> Pause
            </button>
          )}
          <button
            onClick={resetGame}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {gameOver ? 'Play Again' : 'Restart'}
          </button>
          {gameOver && <span className="text-xs font-semibold text-rose-400">Game Over!</span>}
        </div>

        {/* Touch D-Pad */}
        <div className="flex items-center gap-1.5">
          <button onClick={() => changeDir(-1, 0)} className="p-2 rounded-lg bg-slate-800 text-slate-200" aria-label="Left">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button onClick={() => changeDir(0, -1)} className="p-2 rounded-lg bg-slate-800 text-slate-200" aria-label="Up">
            <ArrowUp className="w-4 h-4" />
          </button>
          <button onClick={() => changeDir(0, 1)} className="p-2 rounded-lg bg-slate-800 text-slate-200" aria-label="Down">
            <ArrowDown className="w-4 h-4" />
          </button>
          <button onClick={() => changeDir(1, 0)} className="p-2 rounded-lg bg-slate-800 text-slate-200" aria-label="Right">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
