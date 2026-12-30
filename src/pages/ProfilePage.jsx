import React from 'react'
import { Award, Zap, Gamepad2, BrainCircuit, Heart, Flame, Activity } from 'lucide-react'
import { ACHIEVEMENTS_CATALOG, DEMO_GAMES } from '../data/demoData'
import { usePlayverse } from '../context/PlayverseContext'
import ProtectedGate from '../components/ProtectedGate'

const RARITY_STYLES = {
  Common: 'bg-slate-800 text-slate-300 border-slate-700',
  Rare: 'bg-blue-500/20 text-blue-300 border-blue-400/40',
  Epic: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
  Legendary: 'bg-amber-500/20 text-amber-300 border-amber-400/50',
}

export default function ProfilePage() {
  const {
    profile,
    levelInfo,
    unlockedAchievements,
    recentActivity,
    favorites,
    setActivePage,
  } = usePlayverse()

  const favGames = DEMO_GAMES.filter((g) => favorites.includes(g.id))

  return (
    <ProtectedGate
      title="Your Gamer Profile"
      description="Sign in to view your XP progress, unlocked achievements, stats, and recent activity."
    >
      <div className="space-y-6 animate-fade-in">
        {/* Profile Header */}
        <section className="pv-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center text-2xl font-display font-bold text-white shadow-[0_0_28px_rgba(6,182,212,0.4)] shrink-0">
              {profile.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">{profile.username}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                  Lv.{levelInfo.level}
                </span>
              </div>
              <p className="text-sm text-slate-300 mt-1 max-w-xl">{profile.bio}</p>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-400">
                <span className="flex items-center gap-1 text-amber-300">
                  <Flame className="w-3.5 h-3.5" /> {profile.streakDays} Day Streak
                </span>
                <span>{profile.xp.toLocaleString()} Total XP</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActivePage('settings')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white"
          >
            Edit Profile
          </button>
        </section>

        {/* XP Bar & Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="pv-card rounded-2xl p-4 space-y-2 sm:col-span-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-cyan-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4" /> Level {levelInfo.level} Progress
              </span>
              <span className="text-slate-400 font-mono">
                {levelInfo.xpIntoLevel} / {levelInfo.xpNeededForNext} XP
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-500"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
          </div>

          <div className="pv-card rounded-2xl p-4 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-300">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Arcade Games</span>
              <span className="text-xl font-bold font-mono text-white">{profile.gamesPlayed}</span>
            </div>
          </div>

          <div className="pv-card rounded-2xl p-4 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-300">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Quizzes Completed</span>
              <span className="text-xl font-bold font-mono text-white">{profile.quizzesCompleted}</span>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Achievements (
              {unlockedAchievements.length} / {ACHIEVEMENTS_CATALOG.length})
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACHIEVEMENTS_CATALOG.map((ach) => {
              const unlocked = unlockedAchievements.includes(ach.id)
              return (
                <div
                  key={ach.id}
                  className={`p-4 rounded-2xl border transition ${
                    unlocked
                      ? 'pv-card border-cyan-500/35'
                      : 'bg-slate-950/60 border-slate-800/70 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        RARITY_STYLES[ach.rarity]
                      }`}
                    >
                      {ach.rarity}
                    </span>
                    <span className="text-xs font-mono text-cyan-300">+{ach.xpBonus} XP</span>
                  </div>
                  <h3 className="font-bold text-sm text-white">{ach.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{ach.description}</p>
                  <p className="text-[11px] font-semibold mt-2.5 text-emerald-400">
                    {unlocked ? '✓ Unlocked' : 'Locked'}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Recent Activity & Favorites */}
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="pv-card rounded-2xl p-5 space-y-3">
            <h2 className="font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" /> Recent Activity
            </h2>
            <div className="divide-y divide-slate-800/70">
              {recentActivity.slice(0, 6).map((act) => (
                <div key={act.id} className="py-2.5 flex items-center justify-between text-xs">
                  <span className="text-slate-200">{act.text}</span>
                  <span className="font-mono text-cyan-300 shrink-0 ml-2">+{act.xp} XP</span>
                </div>
              ))}
            </div>
          </section>

          <section className="pv-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-white flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" /> Favorite Games ({favGames.length})
              </h2>
              <button
                onClick={() => setActivePage('favorites')}
                className="text-xs text-cyan-300 hover:underline"
              >
                Manage
              </button>
            </div>
            {favGames.length === 0 ? (
              <p className="text-xs text-slate-400">No favorite games saved yet.</p>
            ) : (
              <div className="space-y-2">
                {favGames.map((g) => (
                  <div
                    key={g.id}
                    className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-white">{g.title}</span>
                    <span className="text-cyan-300">{g.genre}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </ProtectedGate>
  )
}
