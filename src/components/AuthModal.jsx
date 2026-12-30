import React, { useState } from 'react'
import { X, Mail, Lock, User, Zap, ShieldCheck } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

export default function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    isSupabaseConfigured,
    signInDemo,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
  } = usePlayverse()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (!authModalOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (authModalMode === 'login') {
        await signInWithEmail(email, password)
      } else if (authModalMode === 'signup') {
        await signUpWithEmail(email, password, username)
      } else if (authModalMode === 'reset') {
        await resetPassword(email)
        setAuthModalMode('login')
      }
    } catch (err) {
      setError(err.message || 'Authentication error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md rounded-2xl bg-[#0d1224] border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.18)] p-6">
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold">
            P
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              {authModalMode === 'login'
                ? 'Sign In to PLAYVERSE'
                : authModalMode === 'signup'
                ? 'Create Gamer Account'
                : 'Recover Password'}
            </h2>
            <p className="text-xs text-slate-400">
              {isSupabaseConfigured ? 'Connected to Supabase Auth' : 'Local Demo Auth Mode (No backend keys required)'}
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-3 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {authModalMode === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Gamer Tag</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="CyberRunner"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="player@playverse.gg"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {authModalMode !== 'reset' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-semibold text-sm glow-btn disabled:opacity-60"
          >
            {loading
              ? 'Processing...'
              : authModalMode === 'login'
              ? 'Enter PLAYVERSE'
              : authModalMode === 'signup'
              ? 'Create Account'
              : 'Send Recovery Link'}
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={() => signInDemo()}
            className="w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-cyan-500/30 text-cyan-300 font-medium text-sm flex items-center justify-center gap-2 transition"
          >
            <Zap className="w-4 h-4" />
            1-Click Demo Gamer Sign-In
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
          {authModalMode === 'login' ? (
            <>
              <button onClick={() => setAuthModalMode('signup')} className="hover:text-cyan-300">
                Need an account? Sign up
              </button>
              <button onClick={() => setAuthModalMode('reset')} className="hover:text-cyan-300">
                Forgot password?
              </button>
            </>
          ) : (
            <button onClick={() => setAuthModalMode('login')} className="hover:text-cyan-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Back to Sign In
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
