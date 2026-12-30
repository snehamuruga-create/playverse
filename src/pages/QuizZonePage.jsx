import React, { useState, useEffect, useCallback } from 'react'
import { BrainCircuit, Timer, CheckCircle2, XCircle, RotateCcw, Sparkles } from 'lucide-react'
import { QUIZZES_DATA } from '../data/demoData'
import { usePlayverse } from '../context/PlayverseContext'
import GameArtwork from '../components/GameArtwork'

export default function QuizZonePage() {
  const { awardXP, unlockAchievement } = usePlayverse()
  const [activeQuiz, setActiveQuiz] = useState(null)
  const [qIndex, setQIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(15)
  const [selectedOpt, setSelectedOpt] = useState(null)
  const [score, setScore] = useState(0)
  const [archetypeVotes, setArchetypeVotes] = useState({})
  const [finished, setFinished] = useState(false)

  const finishQuiz = useCallback(
    (finalScore, quizObj, votes) => {
      setFinished(true)
      const earned = quizObj.isPersonality
        ? quizObj.questions.length * quizObj.xpPerCorrect
        : Math.max(20, finalScore * quizObj.xpPerCorrect)

      awardXP(earned, `Completed Quiz: ${quizObj.title}`, { isQuiz: true })

      if (!quizObj.isPersonality && finalScore === quizObj.questions.length) {
        unlockAchievement('quiz-master')
      }
      if (quizObj.isPersonality && Object.keys(votes).length > 0) {
        // Archetype computed in results screen
      }
    },
    [awardXP, unlockAchievement]
  )

  useEffect(() => {
    if (!activeQuiz || finished || selectedOpt !== null) return
    if (timeLeft <= 0) {
      // Auto-advance on timeout
      const timer = setTimeout(() => {
        if (qIndex + 1 < activeQuiz.questions.length) {
          setQIndex((i) => i + 1)
          setTimeLeft(activeQuiz.timePerQuestion)
        } else {
          finishQuiz(score, activeQuiz, archetypeVotes)
        }
      }, 400)
      return () => clearTimeout(timer)
    }
    const interval = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearInterval(interval)
  }, [activeQuiz, finished, selectedOpt, timeLeft, qIndex, score, archetypeVotes, finishQuiz])

  const startQuiz = (quiz) => {
    setActiveQuiz(quiz)
    setQIndex(0)
    setTimeLeft(quiz.timePerQuestion)
    setSelectedOpt(null)
    setScore(0)
    setArchetypeVotes({})
    setFinished(false)
  }

  const handleAnswer = (optIdx) => {
    if (selectedOpt !== null || !activeQuiz) return
    setSelectedOpt(optIdx)
    const currentQ = activeQuiz.questions[qIndex]
    let nextScore = score
    let nextVotes = archetypeVotes

    if (activeQuiz.isPersonality) {
      const arch = currentQ.archetypes[optIdx]
      nextVotes = { ...archetypeVotes, [arch]: (archetypeVotes[arch] || 0) + 1 }
      setArchetypeVotes(nextVotes)
    } else if (optIdx === currentQ.answer) {
      nextScore = score + 1
      setScore(nextScore)
    }

    setTimeout(() => {
      if (qIndex + 1 < activeQuiz.questions.length) {
        setQIndex((i) => i + 1)
        setSelectedOpt(null)
        setTimeLeft(activeQuiz.timePerQuestion)
      } else {
        finishQuiz(nextScore, activeQuiz, nextVotes)
      }
    }, 750)
  }

  const topArchetype = Object.entries(archetypeVotes).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Tactician'

  if (activeQuiz) {
    const q = activeQuiz.questions[qIndex]
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveQuiz(null)}
            className="text-xs font-semibold text-cyan-300 hover:underline"
          >
            ← All Quizzes
          </button>
          <span className="text-xs text-slate-400">{activeQuiz.category}</span>
        </div>

        {finished ? (
          <div className="pv-card rounded-3xl p-8 text-center space-y-5">
            <Sparkles className="w-12 h-12 text-cyan-400 mx-auto" />
            <h2 className="text-3xl font-bold text-white">Quiz Complete!</h2>
            {activeQuiz.isPersonality ? (
              <div className="space-y-2">
                <p className="text-sm text-slate-300">Your Playverse Gamer Archetype is:</p>
                <p className="text-2xl font-display font-bold text-cyan-300">{topArchetype}</p>
              </div>
            ) : (
              <p className="text-lg text-slate-200">
                You scored <strong className="text-cyan-300">{score}</strong> out of{' '}
                <strong>{activeQuiz.questions.length}</strong>!
              </p>
            )}
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => startQuiz(activeQuiz)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold flex items-center gap-2 glow-btn"
              >
                <RotateCcw className="w-4 h-4" /> Play Again
              </button>
              <button
                onClick={() => setActiveQuiz(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-sm font-medium"
              >
                Choose Another Quiz
              </button>
            </div>
          </div>
        ) : (
          <div className="pv-card rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">
                Question {qIndex + 1} / {activeQuiz.questions.length}
              </span>
              <span
                className={`flex items-center gap-1.5 font-mono font-bold px-2.5 py-1 rounded-lg ${
                  timeLeft <= 5
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-slate-900 text-cyan-300 border border-slate-800'
                }`}
              >
                <Timer className="w-3.5 h-3.5" /> {timeLeft}s
              </span>
            </div>

            {(q.imageUrl || q.artKey) && (
              <div className="h-44 rounded-2xl overflow-hidden border border-slate-800">
                <GameArtwork artKey={q.artKey} imageUrl={q.imageUrl} alt="Quiz visual clue" />
              </div>
            )}

            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">{q.q}</h2>

            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const isSelected = selectedOpt === idx
                const isCorrect = !activeQuiz.isPersonality && idx === q.answer
                const showFeedback = selectedOpt !== null && !activeQuiz.isPersonality

                let cls = 'bg-slate-900/80 border-slate-800 hover:border-cyan-400/50 text-slate-200'
                if (showFeedback) {
                  if (isCorrect) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  else if (isSelected) cls = 'bg-rose-500/20 border-rose-400 text-rose-200'
                } else if (isSelected) {
                  cls = 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedOpt !== null}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition flex items-center justify-between ${cls}`}
                  >
                    <span>{opt}</span>
                    {showFeedback && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {showFeedback && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400" />}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
          Interactive Challenges
        </span>
        <h1 className="text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
          <BrainCircuit className="w-7 h-7 text-purple-400" /> Quiz Zone
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Beat countdown timers across trivia, visual clues, character lore, and personality scanners to earn XP.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {QUIZZES_DATA.map((quiz) => (
          <div key={quiz.id} className="pv-card rounded-2xl overflow-hidden flex flex-col">
            <div className="h-40 relative">
              <GameArtwork artKey={quiz.artKey} alt={quiz.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1f] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-950/80 border border-cyan-400/30 text-cyan-300">
                {quiz.category}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">{quiz.title}</h2>
                <p className="text-xs text-slate-400 mt-1">{quiz.description}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <span className="text-xs text-slate-300">
                  {quiz.questions.length} Questions • {quiz.timePerQuestion}s/Q
                </span>
                <button
                  onClick={() => startQuiz(quiz)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold glow-btn"
                >
                  Start Quiz
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
