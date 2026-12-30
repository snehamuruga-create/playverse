import React, { useState } from 'react'
import { Trophy, Award, Zap } from 'lucide-react'
import { DEMO_LEADERBOARD } from '../data/demoData'
import { usePlayverse } from '../context/PlayverseContext'

export default function LeaderboardPage() {
  const { profile, levelInfo, unlockedAchievements } = usePlayverse()
  const [tab, setTab] = useState('global') // 'global' | 'weekly' | 'monthly'

  const rows = DEMO_LEADERBOARD[tab] || DEMO_LEADERBOARD.global

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
            Competitive Standings • Demo Rankings
          </span>
          <h1 className="text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
            <Trophy className="w-7 h-7 text-amber-400" /> Leaderboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Sample competitive rankings. Earn XP in Arcade, Quizzes, and Community to climb!
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-xl border border-slate-800 w-fit">
          {[
            { id: 'global', label: 'Global' },
            { id: 'weekly', label: 'Weekly' },
            { id: 'monthly', label: 'Monthly' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Your Current Standing Banner */}
      <div className="pv-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 border-cyan-500/30">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-white">
            {profile.avatar}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{profile.username} (You)</p>
            <p className="text-xs text-cyan-300">
              Level {levelInfo.level} • {unlockedAchievements.length} Achievements
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800">
          <Zap className="w-4 h-4 text-cyan-400" />
          <span className="font-mono font-bold text-white text-sm">{profile.xp.toLocaleString()} XP</span>
        </div>
      </div>

      {/* Rankings Table */}
      <div className="pv-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 bg-slate-900/60">
                <th className="py-3.5 px-4">Rank</th>
                <th className="py-3.5 px-4">Player</th>
                <th className="py-3.5 px-4">Level</th>
                <th className="py-3.5 px-4">Badges</th>
                <th className="py-3.5 px-4 text-right">XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-sm">
              {rows.map((player) => (
                <tr key={player.username} className="hover:bg-white/[0.02] transition">
                  <td className="py-3.5 px-4 font-mono font-bold">
                    <span
                      className={
                        player.rank === 1
                          ? 'text-amber-400'
                          : player.rank === 2
                          ? 'text-slate-200'
                          : player.rank === 3
                          ? 'text-orange-400'
                          : 'text-slate-500'
                      }
                    >
                      #{player.rank}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                        {player.avatar}
                      </div>
                      <span className="font-semibold text-white">{player.username}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-cyan-300 font-semibold">Lv.{player.level}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 text-xs text-purple-300">
                      <Award className="w-3.5 h-3.5" /> {player.badges}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-white">
                    {player.xp.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
