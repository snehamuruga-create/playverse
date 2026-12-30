import React from 'react'

const PALETTES = {
  'cyber-odyssey': { bg1: '#090d1f', bg2: '#1e1b4b', accent: '#06b6d4', accent2: '#a855f7' },
  'neon-drift': { bg1: '#081226', bg2: '#0f172a', accent: '#38bdf8', accent2: '#818cf8' },
  'void-protocol': { bg1: '#060c1a', bg2: '#111827', accent: '#22d3ee', accent2: '#3b82f6' },
  'aether-chronicles': { bg1: '#0d0924', bg2: '#1e103d', accent: '#c084fc', accent2: '#38bdf8' },
  'quantum-apex': { bg1: '#071521', bg2: '#0c2438', accent: '#2dd4bf', accent2: '#3b82f6' },
  'shadow-sector': { bg1: '#110814', bg2: '#1f0b24', accent: '#f43f5e', accent2: '#a855f7' },
  'orbital-strike': { bg1: '#061121', bg2: '#0d213d', accent: '#60a5fa', accent2: '#06b6d4' },
  'chrono-puzzle': { bg1: '#0b1026', bg2: '#1a1f45', accent: '#34d399', accent2: '#38bdf8' },
  'hyper-league': { bg1: '#081421', bg2: '#102a43', accent: '#fbbf24', accent2: '#06b6d4' },
  'mecha-forge': { bg1: '#0c111d', bg2: '#1b2436', accent: '#fb923c', accent2: '#38bdf8' },
}

export default function GameArtwork({ artKey = 'neon-drift', imageUrl, alt = 'Game artwork', className = '' }) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        loading="lazy"
      />
    )
  }

  const p = PALETTES[artKey] || PALETTES['neon-drift']

  return (
    <svg
      viewBox="0 0 640 360"
      className={`w-full h-full object-cover ${className}`}
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${artKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </linearGradient>
        <radialGradient id={`glow-${artKey}`} cx="65%" cy="35%" r="60%">
          <stop offset="0%" stopColor={p.accent} stopOpacity="0.45" />
          <stop offset="55%" stopColor={p.accent2} stopOpacity="0.16" />
          <stop offset="100%" stopColor={p.bg1} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`beam-${artKey}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={p.accent} stopOpacity="0" />
          <stop offset="50%" stopColor={p.accent} stopOpacity="0.85" />
          <stop offset="100%" stopColor={p.accent2} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="640" height="360" fill={`url(#bg-${artKey})`} />
      <rect width="640" height="360" fill={`url(#glow-${artKey})`} />

      {/* Perspective horizon lines */}
      <g opacity="0.22" stroke={p.accent} strokeWidth="1">
        <line x1="0" y1="260" x2="640" y2="260" />
        <line x1="0" y1="290" x2="640" y2="290" />
        <line x1="0" y1="330" x2="640" y2="330" />
        <line x1="320" y1="210" x2="40" y2="360" />
        <line x1="320" y1="210" x2="180" y2="360" />
        <line x1="320" y1="210" x2="320" y2="360" />
        <line x1="320" y1="210" x2="460" y2="360" />
        <line x1="320" y1="210" x2="600" y2="360" />
      </g>

      {/* Futuristic geometric centerpiece */}
      <g transform="translate(320, 155)">
        <circle r="92" fill="none" stroke={p.accent} strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="8 6" />
        <circle r="66" fill="none" stroke={p.accent2} strokeWidth="2" strokeOpacity="0.55" />
        <polygon
          points="0,-54 47,27 -47,27"
          fill={p.accent}
          fillOpacity="0.14"
          stroke={p.accent}
          strokeWidth="2.5"
        />
        <polygon
          points="0,48 40,-22 -40,-22"
          fill="none"
          stroke={p.accent2}
          strokeWidth="1.8"
          strokeOpacity="0.75"
        />
        <circle r="10" fill={p.accent} />
      </g>

      {/* Silhouette skyline */}
      <path
        d="M0,260 L0,210 L48,210 L48,185 L88,185 L88,225 L130,225 L130,170 L172,170 L172,235 L230,235 L230,200 L270,200 L270,245 L385,245 L385,190 L425,190 L425,220 L480,220 L480,165 L535,165 L535,215 L590,215 L590,190 L640,190 L640,260 Z"
        fill="#050711"
        opacity="0.78"
      />

      {/* Light beam */}
      <rect x="0" y="258" width="640" height="3" fill={`url(#beam-${artKey})`} />
    </svg>
  )
}
