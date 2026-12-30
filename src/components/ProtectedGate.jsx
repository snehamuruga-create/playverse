import React from 'react'
import { Lock, LogIn, Zap } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

export default function ProtectedGate({ title, description, children }) {
  const { user, openAuth, signInDemo } = usePlayverse()

  if (user) return children

  return (
    <div className="pv-card rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto my-8 space-y-5 animate-fade-in">
      <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center mx-auto text-cyan-300">
        <Lock className="w-7 h-7" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        <p className="text-sm text-slate-400 mt-2">{description}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          onClick={() => openAuth('login')}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm flex items-center gap-2 glow-btn"
        >
          <LogIn className="w-4 h-4" /> Sign In / Sign Up
        </button>
        <button
          onClick={() => signInDemo()}
          className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-cyan-500/30 text-cyan-300 font-medium text-sm flex items-center gap-2 transition"
        >
          <Zap className="w-4 h-4" /> Quick Demo Sign-In
        </button>
      </div>
    </div>
  )
}
