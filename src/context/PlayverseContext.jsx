import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import {
  ACHIEVEMENTS_CATALOG,
  DAILY_CHALLENGES_TEMPLATE,
  DEMO_COMMUNITY_POSTS,
} from '../data/demoData'

const PlayverseContext = createContext(null)

const STORAGE_KEY = 'playverse_state_v1'

export function calculateLevelInfo(xp = 0) {
  const level = Math.floor(Math.sqrt(xp / 100)) + 1
  const currentLevelBase = Math.pow(level - 1, 2) * 100
  const nextLevelBase = Math.pow(level, 2) * 100
  const span = Math.max(1, nextLevelBase - currentLevelBase)
  const progressPercent = Math.min(100, Math.round(((xp - currentLevelBase) / span) * 100))
  return {
    level,
    xpIntoLevel: xp - currentLevelBase,
    xpNeededForNext: nextLevelBase - currentLevelBase,
    progressPercent,
    nextLevelTotalXp: nextLevelBase,
  }
}

const DEFAULT_PREFERENCES = {
  notifications: true,
  soundEffects: true,
  accent: 'cyan',
  publicProfile: true,
  compactCards: false,
}

const DEFAULT_PROFILE = {
  id: 'demo-user-1',
  username: 'CyberRunner',
  email: 'runner@playverse.demo',
  avatar: 'CR',
  bio: 'Exploring the Playverse. Chasing high scores and rare achievements.',
  xp: 280,
  streakDays: 3,
  gamesPlayed: 2,
  quizzesCompleted: 1,
  playedArcadeIds: ['tic-tac-toe'],
  preferences: DEFAULT_PREFERENCES,
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function PlayverseProvider({ children }) {
  const saved = loadSavedState()

  const [user, setUser] = useState(saved?.user ?? null)
  const [profile, setProfile] = useState(saved?.profile ?? DEFAULT_PROFILE)
  const [favorites, setFavorites] = useState(saved?.favorites ?? ['cyber-odyssey-2099', 'neon-drift-apex'])
  const [unlockedAchievements, setUnlockedAchievements] = useState(
    saved?.unlockedAchievements ?? ['first-steps']
  )
  const [challengeProgress, setChallengeProgress] = useState(
    saved?.challengeProgress ?? {
      'dc-arcade': { count: 1, claimed: false },
      'dc-quiz': { count: 0, claimed: false },
      'dc-community': { count: 0, claimed: false },
    }
  )
  const [recentActivity, setRecentActivity] = useState(
    saved?.recentActivity ?? [
      { id: 'act-1', text: 'Joined PLAYVERSE Demo Hub', xp: 100, time: 'Today' },
      { id: 'act-2', text: 'Unlocked achievement: Grid Initiate', xp: 50, time: 'Today' },
    ]
  )
  const [posts, setPosts] = useState(saved?.posts ?? DEMO_COMMUNITY_POSTS)
  const [notifications, setNotifications] = useState(
    saved?.notifications ?? [
      {
        id: 'n1',
        title: 'Welcome to PLAYVERSE',
        body: 'Play Arcade games or Quizzes to earn XP and climb the leaderboard!',
        read: false,
        time: 'Just now',
      },
    ]
  )
  const [toasts, setToasts] = useState([])
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState('login')
  const [activePage, setActivePage] = useState('home')
  const [globalSearch, setGlobalSearch] = useState('')
  const [selectedGameModal, setSelectedGameModal] = useState(null)

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          profile,
          favorites,
          unlockedAchievements,
          challengeProgress,
          recentActivity,
          posts,
          notifications,
        })
      )
    } catch {
      // ignore storage quota errors
    }
  }, [user, profile, favorites, unlockedAchievements, challengeProgress, recentActivity, posts, notifications])

  // Sync Supabase session if configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email, mode: 'supabase' })
      }
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email, mode: 'supabase' })
      }
    })
    return () => listener?.subscription?.unsubscribe()
  }, [])

  const pushToast = useCallback((toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev, { id, ...toast }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3600)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const unlockAchievement = useCallback(
    (achievementId) => {
      if (unlockedAchievements.includes(achievementId)) return
      const ach = ACHIEVEMENTS_CATALOG.find((a) => a.id === achievementId)
      if (!ach) return

      setUnlockedAchievements((prev) => (prev.includes(achievementId) ? prev : [...prev, achievementId]))
      setProfile((prev) => ({ ...prev, xp: prev.xp + ach.xpBonus }))
      setRecentActivity((prev) => [
        {
          id: `ach-${Date.now()}`,
          text: `Unlocked ${ach.rarity} Achievement: ${ach.title}`,
          xp: ach.xpBonus,
          time: 'Just now',
        },
        ...prev.slice(0, 14),
      ])
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: `Achievement Unlocked (${ach.rarity})`,
          body: `${ach.title} — +${ach.xpBonus} XP`,
          read: false,
          time: 'Just now',
        },
        ...prev,
      ])
      pushToast({
        type: 'achievement',
        title: `Achievement Unlocked: ${ach.title}`,
        subtitle: `${ach.rarity} • +${ach.xpBonus} XP`,
      })
    },
    [unlockedAchievements, pushToast]
  )

  const awardXP = useCallback(
    (amount, reason, meta = {}) => {
      setProfile((prev) => {
        const nextXp = prev.xp + amount
        const nextPlayedIds =
          meta.arcadeId && !prev.playedArcadeIds.includes(meta.arcadeId)
            ? [...prev.playedArcadeIds, meta.arcadeId]
            : prev.playedArcadeIds

        const nextProfile = {
          ...prev,
          xp: nextXp,
          gamesPlayed: meta.isArcade ? prev.gamesPlayed + 1 : prev.gamesPlayed,
          quizzesCompleted: meta.isQuiz ? prev.quizzesCompleted + 1 : prev.quizzesCompleted,
          playedArcadeIds: nextPlayedIds,
        }
        return nextProfile
      })

      setRecentActivity((prev) => [
        { id: `act-${Date.now()}`, text: reason, xp: amount, time: 'Just now' },
        ...prev.slice(0, 14),
      ])

      pushToast({
        type: 'xp',
        title: `+${amount} XP Earned`,
        subtitle: reason,
      })

      // Update daily challenges
      if (meta.isArcade) {
        setChallengeProgress((prev) => ({
          ...prev,
          'dc-arcade': {
            ...prev['dc-arcade'],
            count: prev['dc-arcade'].count + 1,
          },
        }))
        unlockAchievement('first-steps')
      }
      if (meta.isQuiz) {
        setChallengeProgress((prev) => ({
          ...prev,
          'dc-quiz': {
            ...prev['dc-quiz'],
            count: prev['dc-quiz'].count + 1,
          },
        }))
        unlockAchievement('first-steps')
      }
      if (meta.isCommunity) {
        setChallengeProgress((prev) => ({
          ...prev,
          'dc-community': {
            ...prev['dc-community'],
            count: prev['dc-community'].count + 1,
          },
        }))
        unlockAchievement('social-spark')
      }
    },
    [pushToast, unlockAchievement]
  )

  // Check level & multi-game achievements reactively
  useEffect(() => {
    const { level } = calculateLevelInfo(profile.xp)
    if (level >= 5) unlockAchievement('level-five')
    if (profile.playedArcadeIds?.length >= 3) unlockAchievement('arcade-hat-trick')
  }, [profile.xp, profile.playedArcadeIds, unlockAchievement])

  useEffect(() => {
    if (favorites.length >= 3) unlockAchievement('curator')
  }, [favorites.length, unlockAchievement])

  const claimDailyChallenge = useCallback(
    (challengeId) => {
      const template = DAILY_CHALLENGES_TEMPLATE.find((c) => c.id === challengeId)
      const prog = challengeProgress[challengeId]
      if (!template || !prog || prog.claimed || prog.count < template.target) return

      setChallengeProgress((prev) => ({
        ...prev,
        [challengeId]: { ...prev[challengeId], claimed: true },
      }))
      awardXP(template.xpReward, `Completed Daily Challenge: ${template.title}`)
    },
    [challengeProgress, awardXP]
  )

  const toggleFavorite = useCallback(
    (gameId, gameTitle) => {
      setFavorites((prev) => {
        const exists = prev.includes(gameId)
        const next = exists ? prev.filter((id) => id !== gameId) : [...prev, gameId]
        pushToast({
          type: 'info',
          title: exists ? 'Removed from Favorites' : 'Saved to Favorites',
          subtitle: gameTitle || gameId,
        })
        return next
      })
    },
    [pushToast]
  )

  const createPost = useCallback(
    ({ title, body, tag }) => {
      if (!user) {
        setAuthModalMode('login')
        setAuthModalOpen(true)
        return false
      }
      const { level } = calculateLevelInfo(profile.xp)
      const newPost = {
        id: `post-${Date.now()}`,
        authorName: profile.username,
        authorLevel: level,
        authorAvatar: profile.avatar || profile.username.slice(0, 2).toUpperCase(),
        tag: tag || 'Discussion',
        title,
        body,
        likes: 0,
        likedByMe: false,
        createdAt: 'Just now',
        comments: [],
      }
      setPosts((prev) => [newPost, ...prev])
      awardXP(25, 'Published a Community post', { isCommunity: true })
      return true
    },
    [user, profile, awardXP]
  )

  const toggleLikePost = useCallback(
    (postId) => {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                likedByMe: !p.likedByMe,
                likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
              }
            : p
        )
      )
      setChallengeProgress((prev) => ({
        ...prev,
        'dc-community': {
          ...prev['dc-community'],
          count: Math.max(prev['dc-community'].count, 1),
        },
      }))
    },
    []
  )

  const addComment = useCallback(
    (postId, body) => {
      if (!user) {
        setAuthModalMode('login')
        setAuthModalOpen(true)
        return false
      }
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [
                  ...p.comments,
                  {
                    id: `c-${Date.now()}`,
                    author: profile.username,
                    body,
                    createdAt: 'Just now',
                  },
                ],
              }
            : p
        )
      )
      awardXP(15, 'Commented on a Community post', { isCommunity: true })
      return true
    },
    [user, profile.username, awardXP]
  )

  const signInDemo = useCallback(
    (customName) => {
      const name = (customName || profile.username || 'CyberRunner').trim()
      setUser({ id: 'demo-user-1', email: profile.email, mode: 'demo' })
      setProfile((prev) => ({
        ...prev,
        username: name,
        avatar: name.slice(0, 2).toUpperCase(),
      }))
      setAuthModalOpen(false)
      pushToast({
        type: 'info',
        title: `Welcome back, ${name}!`,
        subtitle: 'Signed in (Local Demo Mode)',
      })
    },
    [profile.username, profile.email, pushToast]
  )

  const signInWithEmail = useCallback(
    async (email, password) => {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        setUser({ id: data.user.id, email: data.user.email, mode: 'supabase' })
      } else {
        const handle = email.split('@')[0] || 'CyberRunner'
        setUser({ id: 'demo-user-1', email, mode: 'demo' })
        setProfile((prev) => ({
          ...prev,
          email,
          username: prev.username === 'CyberRunner' ? handle : prev.username,
          avatar: (prev.username === 'CyberRunner' ? handle : prev.username).slice(0, 2).toUpperCase(),
        }))
      }
      setAuthModalOpen(false)
      pushToast({ type: 'info', title: 'Signed in to PLAYVERSE', subtitle: email })
    },
    [pushToast]
  )

  const signUpWithEmail = useCallback(
    async (email, password, username) => {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username } },
        })
        if (error) throw error
        if (data.user) {
          setUser({ id: data.user.id, email: data.user.email, mode: 'supabase' })
        }
      } else {
        setUser({ id: 'demo-user-1', email, mode: 'demo' })
      }
      setProfile((prev) => ({
        ...prev,
        email,
        username: username || email.split('@')[0],
        avatar: (username || email).slice(0, 2).toUpperCase(),
      }))
      setAuthModalOpen(false)
      pushToast({
        type: 'xp',
        title: 'Account Created!',
        subtitle: `Welcome to PLAYVERSE, ${username || email}`,
      })
    },
    [pushToast]
  )

  const resetPassword = useCallback(
    async (email) => {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.resetPasswordForEmail(email)
        if (error) throw error
      }
      pushToast({
        type: 'info',
        title: 'Recovery Link Dispatched',
        subtitle: isSupabaseConfigured
          ? `Check ${email} for reset instructions.`
          : `Demo Mode: Simulated reset link sent to ${email}.`,
      })
    },
    [pushToast]
  )

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
    setUser(null)
    pushToast({ type: 'info', title: 'Signed out', subtitle: 'See you next time in the Playverse.' })
    if (['profile', 'favorites', 'settings'].includes(activePage)) {
      setActivePage('home')
    }
  }, [activePage, pushToast])

  const updateProfile = useCallback(
    (updates) => {
      setProfile((prev) => ({
        ...prev,
        ...updates,
        avatar: updates.username ? updates.username.slice(0, 2).toUpperCase() : prev.avatar,
      }))
      pushToast({ type: 'info', title: 'Profile Updated', subtitle: 'Your changes have been saved.' })
    },
    [pushToast]
  )

  const updatePreferences = useCallback(
    (prefUpdates) => {
      setProfile((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...prefUpdates },
      }))
      pushToast({ type: 'info', title: 'Preferences Saved', subtitle: 'Settings updated.' })
    },
    [pushToast]
  )

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const openAuth = useCallback((mode = 'login') => {
    setAuthModalMode(mode)
    setAuthModalOpen(true)
  }, [])

  return (
    <PlayverseContext.Provider
      value={{
        isSupabaseConfigured,
        user,
        profile,
        levelInfo: calculateLevelInfo(profile.xp),
        favorites,
        unlockedAchievements,
        challengeProgress,
        recentActivity,
        posts,
        notifications,
        toasts,
        authModalOpen,
        setAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        openAuth,
        activePage,
        setActivePage,
        globalSearch,
        setGlobalSearch,
        selectedGameModal,
        setSelectedGameModal,
        awardXP,
        unlockAchievement,
        claimDailyChallenge,
        toggleFavorite,
        createPost,
        toggleLikePost,
        addComment,
        signInDemo,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        signOut,
        updateProfile,
        updatePreferences,
        markNotificationsRead,
        dismissToast,
      }}
    >
      {children}
    </PlayverseContext.Provider>
  )
}

export function usePlayverse() {
  const ctx = useContext(PlayverseContext)
  if (!ctx) throw new Error('usePlayverse must be used inside PlayverseProvider')
  return ctx
}
