import React, { useState, useEffect } from 'react'
import { RotateCcw, Users, Cpu } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function checkWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] }
    }
  }
  if (board.every(Boolean)) return { winner: 'DRAW', line: [] }
  return null
}

function getBestAiMove(board) {
  // Win if possible, block if needed, else center/corner/random
  for (const mark of ['O', 'X']) {
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        const copy = [...board]
        copy[i] = mark
        if (checkWinner(copy)?.winner === mark) return i
      }
    }
  }
  if (!board[4]) return 4
  const corners = [0, 2, 6, 8].filter((i) => !board[i])
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)]
  const avail = board.map((v, i) => (v ? null : i)).filter((v) => v !== null)
  return avail[Math.floor(Math.random() * avail.length)]
}

export default function TicTacToeGame() {
  const { awardXP } = usePlayverse()
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xTurn, setXTurn] = useState(true)
  const [vsAi, setVsAi] = useState(true)
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })
  const [rewarded, setRewarded] = useState(false)

  const result = checkWinner(board)

  useEffect(() => {
    if (result && !rewarded) {
      setRewarded(true)
      if (result.winner === 'X') {
        setScores((s) => ({ ...s, X: s.X + 1 }))
        awardXP(40, 'Won Cyber Tic-Tac-Toe', { isArcade: true, arcadeId: 'tic-tac-toe' })
      } else if (result.winner === 'O') {
        setScores((s) => ({ ...s, O: s.O + 1 }))
        awardXP(15, 'Played Cyber Tic-Tac-Toe', { isArcade: true, arcadeId: 'tic-tac-toe' })
      } else {
        setScores((s) => ({ ...s, draws: s.draws + 1 }))
        awardXP(20, 'Draw in Cyber Tic-Tac-Toe', { isArcade: true, arcadeId: 'tic-tac-toe' })
      }
    }
  }, [result, rewarded, awardXP])

  useEffect(() => {
    if (vsAi && !xTurn && !result) {
      const timer = setTimeout(() => {
        const move = getBestAiMove(board)
        if (move !== undefined) {
          setBoard((prev) => {
            const next = [...prev]
            next[move] = 'O'
            return next
          })
          setXTurn(true)
        }
      }, 360)
      return () => clearTimeout(timer)
    }
  }, [vsAi, xTurn, result, board])

  const handleCell = (idx) => {
    if (board[idx] || result) return
    if (vsAi && !xTurn) return
    const next = [...board]
    next[idx] = xTurn ? 'X' : 'O'
    setBoard(next)
    setXTurn(!xTurn)
  }

  const resetBoard = () => {
    setBoard(Array(9).fill(null))
    setXTurn(true)
    setRewarded(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          Align 3 cyber-marks horizontally, vertically, or diagonally. Win to earn +40 XP.
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setVsAi(true)
              resetBoard()
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border ${
              vsAi ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300' : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> Vs AI
          </button>
          <button
            onClick={() => {
              setVsAi(false)
              resetBoard()
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border ${
              !vsAi ? 'bg-purple-500/20 border-purple-400/50 text-purple-300' : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> 2 Players
          </button>
        </div>
      </div>

      {/* Scoreboard */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-slate-900/80 border border-cyan-500/25">
          <span className="text-[11px] text-cyan-300 block">Player X</span>
          <span className="text-xl font-bold font-mono text-white">{scores.X}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 block">Draws</span>
          <span className="text-xl font-bold font-mono text-white">{scores.draws}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/80 border border-purple-500/25">
          <span className="text-[11px] text-purple-300 block">{vsAi ? 'Neural AI (O)' : 'Player O'}</span>
          <span className="text-xl font-bold font-mono text-white">{scores.O}</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto">
        {board.map((val, idx) => {
          const isWinCell = result?.line?.includes(idx)
          return (
            <button
              key={idx}
              onClick={() => handleCell(idx)}
              className={`h-24 rounded-2xl text-3xl font-display font-bold border transition flex items-center justify-center ${
                isWinCell
                  ? 'bg-cyan-500/25 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                  : 'bg-slate-900/90 border-slate-800 hover:border-cyan-500/40'
              } ${val === 'X' ? 'text-cyan-300' : 'text-purple-400'}`}
            >
              {val}
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-semibold text-white">
          {result
            ? result.winner === 'DRAW'
              ? 'Match Draw!'
              : `${result.winner === 'X' ? 'Player X' : vsAi ? 'Neural AI' : 'Player O'} Wins!`
            : `Turn: ${xTurn ? 'Player X' : vsAi ? 'Neural AI...' : 'Player O'}`}
        </span>
        <button
          onClick={resetBoard}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Restart
        </button>
      </div>
    </div>
  )
}
