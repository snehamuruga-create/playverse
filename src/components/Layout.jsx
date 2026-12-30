import React, { useState } from 'react'
import {
  Home,
  Compass,
  Gamepad2,
  BrainCircuit,
  Trophy,
  MessageSquare,
  Newspaper,
  Heart,
  User,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  Zap,
  Flame,
  LogIn,
} from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'arcade', label: 'Arcade', icon: Gamepad2 },
  { id: 'quizzes', label: 'Quizzes', icon: BrainCircuit },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'community', label: 'Community', icon: MessageSquare },
  { id: 'news', label: 'Gaming News', icon: Newspaper },
  { id: 'favorites', label: 'Favorites', icon: Heart, protected: true },
  { id: 'profile', label: 'My Profile', icon: User, protected: true },
  { id: 'settings', label: 'Settings', icon: Settings, protected: true },
]

export default function Layout({ children }) {
  const {
    user,
    profile,
    levelInfo,
    notifications,
    markNotificationsRead,
    activePage,
    setActivePage,
    globalSearch,
    setGlobalSearch,
    openAuth,
    isSupabaseConfigured,
  } = usePlayverse()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleNav = (id) => {
    setActivePage(id)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (activePage !== 'explore') {
      setActivePage('explore')
    }
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="p-5 flex items-center gap-3 border-b border-slate-800/80">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.45)] shrink-0">
          <Gamepad2 className="w-6 h-6 text-white" />
        </div>
        <div className="min-w-0">
          <span className="font-display font-bold text-lg tracking-wider text-white block leading-none">
            PLAYVERSE
          </span>
          <span className="text-[11px] text-cyan-300/80 block mt-1 truncate">
            One universe. Endless play.
          </span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = activePage === item.id
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-purple-500/10 text-cyan-300 border border-cyan-400/35 shadow-[0_0_16px_rgba(6,182,212,0.15)]'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : 'text-slate-400'}`} />
                {item.label}
              </span>
              {item.protected && !user && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                  Auth
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Player XP Widget */}
      <div className="p-4 m-3 rounded-2xl bg-slate-900/80 border border-slate-800/90 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" /> Level {levelInfo.level}
          </span>
          <span className="text-[11px] text-amber-300 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" /> {profile.streakDays}d streak
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-500"
            style={{ width: `${levelInfo.progressPercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>{profile.xp.toLocaleString()} XP</span>
          <span>{levelInfo.progressPercent}% to Lv.{levelInfo.level + 1}</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex bg-[#070913] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-800/80 bg-[#090d1c]/95 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#090d1c] border-r border-slate-800 h-full z-10">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-slate-800/80 bg-[#070913]/85 backdrop-blur-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search games, genres, or tags..."
                aria-label="Search games"
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 transition"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900 border border-slate-700/80 text-slate-300">
              {isSupabaseConfigured ? 'Live Backend' : 'Local Demo Mode'}
            </span>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((o) => !o)
                  markNotificationsRead()
                }}
                className="relative p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl bg-[#0d1224] border border-slate-700/80 shadow-2xl p-3 z-40 animate-fade-in">
                  <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-800">
                    <span className="text-xs font-semibold text-white">Notifications</span>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/70 mt-1">
                    {notifications.slice(0, 6).map((n) => (
                      <div key={n.id} className="py-2.5 px-2">
                        <p className="text-xs font-semibold text-cyan-300">{n.title}</p>
                        <p className="text-xs text-slate-300 mt-0.5">{n.body}</p>
                        <p className="text-[10px] text-slate-500 mt-1">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Avatar / Sign In */}
            {user ? (
              <button
                onClick={() => handleNav('profile')}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                  {profile.avatar}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-white leading-none">{profile.username}</p>
                  <p className="text-[10px] text-cyan-300 mt-0.5">Lv.{levelInfo.level}</p>
                </div>
              </button>
            ) : (
              <button
                onClick={() => openAuth('login')}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 glow-btn"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 bg-[#060811] px-6 py-8 mt-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-cyan-400" />
                <span className="font-display font-bold tracking-wider text-white">PLAYVERSE</span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                One universe. Endless ways to play. Built with React, Vite, Tailwind CSS & Supabase.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400">
              <button onClick={() => handleNav('explore')} className="hover:text-cyan-300">
                Explore Games
              </button>
              <button onClick={() => handleNav('arcade')} className="hover:text-cyan-300">
                Browser Arcade
              </button>
              <button onClick={() => handleNav('quizzes')} className="hover:text-cyan-300">
                Quiz Zone
              </button>
              <button onClick={() => handleNav('leaderboard')} className="hover:text-cyan-300">
                Leaderboard
              </button>
              <button onClick={() => handleNav('community')} className="hover:text-cyan-300">
                Community
              </button>
              <button onClick={() => handleNav('news')} className="hover:text-cyan-300">
                Gaming News
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
