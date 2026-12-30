import React, { useState } from 'react'
import { Settings, User, Bell, Shield, Palette, LogOut, Save } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'
import ProtectedGate from '../components/ProtectedGate'

export default function SettingsPage() {
  const { profile, updateProfile, updatePreferences, signOut } = usePlayverse()

  const [username, setUsername] = useState(profile.username)
  const [bio, setBio] = useState(profile.bio)

  const handleSaveProfile = (e) => {
    e.preventDefault()
    if (!username.trim()) return
    updateProfile({ username: username.trim(), bio: bio.trim() })
  }

  const prefs = profile.preferences || {}

  return (
    <ProtectedGate
      title="Account & Settings"
      description="Sign in to customize your PLAYVERSE profile, notifications, theme, and privacy preferences."
    >
      <div className="max-w-3xl space-y-6 animate-fade-in">
        <div>
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
            Configuration
          </span>
          <h1 className="text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
            <Settings className="w-7 h-7 text-cyan-400" /> Settings
          </h1>
        </div>

        {/* Profile Settings */}
        <form onSubmit={handleSaveProfile} className="pv-card rounded-2xl p-6 space-y-4">
          <h2 className="font-bold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-cyan-400" /> Profile Settings
          </h2>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Gamer Tag</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold flex items-center gap-2 glow-btn"
          >
            <Save className="w-4 h-4" /> Save Profile
          </button>
        </form>

        {/* Preferences */}
        <div className="pv-card rounded-2xl p-6 space-y-4">
          <h2 className="font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-purple-400" /> Notifications & Account Preferences
          </h2>

          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-white">Achievement & XP Alerts</p>
              <p className="text-xs text-slate-400">Show live notifications when unlocking rewards</p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(prefs.notifications)}
              onChange={(e) => updatePreferences({ notifications: e.target.checked })}
              className="w-4 h-4 accent-cyan-400"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-white">Arcade Sound Effects</p>
              <p className="text-xs text-slate-400">Enable subtle audio cues during mini-games</p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(prefs.soundEffects)}
              onChange={(e) => updatePreferences({ soundEffects: e.target.checked })}
              className="w-4 h-4 accent-cyan-400"
            />
          </label>
        </div>

        {/* Theme & Privacy */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="pv-card rounded-2xl p-5 space-y-3">
            <h2 className="font-bold text-white flex items-center gap-2 text-sm">
              <Palette className="w-4 h-4 text-cyan-400" /> Theme Accent
            </h2>
            <div className="flex gap-2">
              {['cyan', 'purple', 'blue'].map((accent) => (
                <button
                  key={accent}
                  type="button"
                  onClick={() => updatePreferences({ accent })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border ${
                    prefs.accent === accent
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {accent}
                </button>
              ))}
            </div>
          </div>

          <div className="pv-card rounded-2xl p-5 space-y-3">
            <h2 className="font-bold text-white flex items-center gap-2 text-sm">
              <Shield className="w-4 h-4 text-emerald-400" /> Privacy
            </h2>
            <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer">
              <span>Show profile on Leaderboards</span>
              <input
                type="checkbox"
                checked={Boolean(prefs.publicProfile)}
                onChange={(e) => updatePreferences({ publicProfile: e.target.checked })}
                className="w-4 h-4 accent-cyan-400"
              />
            </label>
          </div>
        </div>

        {/* Logout */}
        <div className="pv-card rounded-2xl p-5 flex items-center justify-between border-rose-500/25">
          <div>
            <h2 className="font-bold text-white text-sm">Sign Out</h2>
            <p className="text-xs text-slate-400">End your current session on this device</p>
          </div>
          <button
            onClick={signOut}
            className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </ProtectedGate>
  )
}
