import React from 'react'
import {
  Sparkles,
  Gamepad2,
  BrainCircuit,
  Trophy,
  Newspaper,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Zap,
  Play,
} from 'lucide-react'
import {
  DEMO_GAMES,
  ARCADE_GAMES_META,
  QUIZZES_DATA,
  DAILY_CHALLENGES_TEMPLATE,
  DEMO_LEADERBOARD,
  DEMO_NEWS,
} from '../data/demoData'
import { usePlayverse } from '../context/PlayverseContext'
import GameCard from '../components/GameCard'
import GameArtwork from '../components/GameArtwork'

export default function HomePage() {
  const {
    setActivePage,
    setSelectedGameModal,
    challengeProgress,
    claimDailyChallenge,
    posts,
  } = usePlayverse()

  const heroGame = DEMO_GAMES[0]
  const trendingGames = DEMO_GAMES.filter((g) => g.trending).slice(0, 4)
  const recentGames = DEMO_GAMES.filter((g) => g.recent).slice(0, 4)

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden border border-cyan-500/25 bg-[#0b1022] shadow-[0_20px_60px_-20px_rgba(6,182,212,0.25)]">
        <div className="grid lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-5 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
              <Sparkles className="w-3.5 h-3.5" /> Featured Universe • Demo Showcase
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {heroGame.title}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {heroGame.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => setActivePage('arcade')}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-semibold text-sm flex items-center gap-2 glow-btn"
              >
                <Play className="w-4 h-4 fill-white" />
                Launch Arcade
              </button>
              <button
                onClick={() => setSelectedGameModal(heroGame)}
                className="px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-100 font-medium text-sm transition"
              >
                Explore Details
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 h-64 sm:h-80 lg:h-[400px] relative">
            <GameArtwork
              artKey={heroGame.artKey}
              imageUrl={heroGame.imageUrl}
              alt={heroGame.title}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b1022] via-[#0b1022]/30 to-transparent lg:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1022] via-transparent to-transparent lg:hidden" />
          </div>
        </div>
      </section>

      {/* Daily Gaming Challenges */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" /> Daily Gaming Challenges
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Complete missions to earn bonus XP and streak rewards</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {DAILY_CHALLENGES_TEMPLATE.map((ch) => {
            const prog = challengeProgress[ch.id] || { count: 0, claimed: false }
            const pct = Math.min(100, Math.round((prog.count / ch.target) * 100))
            const ready = prog.count >= ch.target && !prog.claimed
            return (
              <div key={ch.id} className="pv-card rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-sm text-white">{ch.title}</h3>
                    <span className="text-xs font-mono text-cyan-300 bg-cyan-500/15 px-2 py-0.5 rounded-md">
                      +{ch.xpReward} XP
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{ch.description}</p>
                </div>
                <div className="space-y-2">
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {Math.min(prog.count, ch.target)} / {ch.target}
                    </span>
                    {prog.claimed ? (
                      <span className="text-emerald-400 flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Claimed
                      </span>
                    ) : ready ? (
                      <button
                        onClick={() => claimDailyChallenge(ch.id)}
                        className="px-3 py-1 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400 transition"
                      >
                        Claim XP
                      </button>
                    ) : (
                      <span className="text-slate-500">In Progress</span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Trending Games */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Trending Games</h2>
          <button
            onClick={() => setActivePage('explore')}
            className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trendingGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Popular Mini-Games + Gaming Quizzes */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-purple-400" /> Popular Mini-Games
            </h2>
            <button
              onClick={() => setActivePage('arcade')}
              className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
            >
              Open Arcade <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {ARCADE_GAMES_META.slice(0, 4).map((m) => (
              <button
                key={m.id}
                onClick={() => setActivePage('arcade')}
                className="pv-card rounded-2xl p-4 text-left flex items-center justify-between gap-3 group"
              >
                <div>
                  <span className="text-[11px] font-medium text-purple-300">{m.difficulty}</span>
                  <h3 className="font-semibold text-white group-hover:text-cyan-300 transition mt-0.5">
                    {m.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{m.subtitle}</p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-mono">
                  +{m.xpReward} XP
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-cyan-400" /> Gaming Quizzes
            </h2>
            <button
              onClick={() => setActivePage('quizzes')}
              className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
            >
              Quiz Zone <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {QUIZZES_DATA.slice(0, 3).map((q) => (
              <button
                key={q.id}
                onClick={() => setActivePage('quizzes')}
                className="w-full pv-card rounded-2xl p-4 text-left flex items-center justify-between gap-3 group"
              >
                <div>
                  <span className="text-[11px] text-cyan-300 font-medium">{q.category}</span>
                  <h3 className="font-semibold text-sm text-white group-hover:text-cyan-300 transition">
                    {q.title}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 shrink-0">{q.questions.length} Qs →</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Recently Added Games */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Recently Added</h2>
          <button
            onClick={() => setActivePage('explore')}
            className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
          >
            Browse Catalog <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recentGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Leaderboard Preview, Latest News, Featured Community */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Top Players Preview */}
        <section className="pv-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" /> Top Players (Demo)
            </h2>
            <button onClick={() => setActivePage('leaderboard')} className="text-xs text-cyan-300 hover:underline">
              Full Board
            </button>
          </div>
          <div className="space-y-2.5">
            {DEMO_LEADERBOARD.global.slice(0, 4).map((p) => (
              <div
                key={p.rank}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 text-xs font-mono font-bold text-amber-400">#{p.rank}</span>
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-[11px] font-bold">
                    {p.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{p.username}</p>
                    <p className="text-[10px] text-slate-400">Lv.{p.level}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-cyan-300">{p.xp.toLocaleString()} XP</span>
              </div>
            ))}
          </div>
        </section>

        {/* Latest News */}
        <section className="pv-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-white flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-cyan-400" /> Latest News (Demo)
            </h2>
            <button onClick={() => setActivePage('news')} className="text-xs text-cyan-300 hover:underline">
              All News
            </button>
          </div>
          <div className="space-y-3">
            {DEMO_NEWS.slice(0, 3).map((n) => (
              <button
                key={n.id}
                onClick={() => setActivePage('news')}
                className="w-full text-left p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-cyan-500/40 transition"
              >
                <span className="text-[10px] font-semibold text-purple-300">{n.category} • {n.date}</span>
                <p className="text-xs font-semibold text-white mt-1 line-clamp-2">{n.title}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Community */}
        <section className="pv-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-purple-400" /> Community Pulse
            </h2>
            <button onClick={() => setActivePage('community')} className="text-xs text-cyan-300 hover:underline">
              Join Feed
            </button>
          </div>
          <div className="space-y-3">
            {posts.slice(0, 2).map((post) => (
              <button
                key={post.id}
                onClick={() => setActivePage('community')}
                className="w-full text-left p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-cyan-500/40 transition"
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>{post.authorName}</span>
                  <span>{post.likes} likes</span>
                </div>
                <p className="text-xs font-semibold text-white mt-1 line-clamp-2">{post.title}</p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
