import React from 'react'
import { Award, Sparkles, Info, X } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

export default function ToastContainer() {
  const { toasts, dismissToast } = usePlayverse()

  if (!toasts.length) return null

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const isAch = toast.type === 'achievement'
        const isXp = toast.type === 'xp'
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-fade-in flex items-start gap-3 p-3.5 rounded-xl border backdrop-blur-xl shadow-2xl ${
              isAch
                ? 'bg-purple-950/90 border-purple-400/50 text-purple-50'
                : isXp
                ? 'bg-cyan-950/90 border-cyan-400/50 text-cyan-50'
                : 'bg-slate-900/95 border-slate-700/80 text-slate-100'
            }`}
          >
            <div
              className={`p-2 rounded-lg shrink-0 ${
                isAch
                  ? 'bg-purple-500/20 text-purple-300'
                  : isXp
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'bg-blue-500/20 text-blue-300'
              }`}
            >
              {isAch ? <Award className="w-5 h-5" /> : isXp ? <Sparkles className="w-5 h-5" /> : <Info className="w-5 h-5" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold leading-tight">{toast.title}</p>
              {toast.subtitle && (
                <p className="text-xs text-slate-300 mt-0.5 truncate">{toast.subtitle}</p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-white p-1 rounded-md"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
