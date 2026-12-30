import React from 'react'
import { PlayverseProvider, usePlayverse } from './context/PlayverseContext'
import Layout from './components/Layout'
import AuthModal from './components/AuthModal'
import GameDetailModal from './components/GameDetailModal'
import ToastContainer from './components/ToastContainer'

import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import ArcadePage from './pages/ArcadePage'
import QuizZonePage from './pages/QuizZonePage'
import LeaderboardPage from './pages/LeaderboardPage'
import CommunityPage from './pages/CommunityPage'
import NewsPage from './pages/NewsPage'
import FavoritesPage from './pages/FavoritesPage'
import ProfilePage from './pages/ProfilePage'
import SettingsPage from './pages/SettingsPage'

const PAGES = {
  home: HomePage,
  explore: ExplorePage,
  arcade: ArcadePage,
  quizzes: QuizZonePage,
  leaderboard: LeaderboardPage,
  community: CommunityPage,
  news: NewsPage,
  favorites: FavoritesPage,
  profile: ProfilePage,
  settings: SettingsPage,
}

function PlayverseShell() {
  const { activePage } = usePlayverse()
  const ActivePageComponent = PAGES[activePage] || HomePage

  return (
    <Layout>
      <ActivePageComponent />
      <AuthModal />
      <GameDetailModal />
      <ToastContainer />
    </Layout>
  )
}

export default function App() {
  return (
    <PlayverseProvider>
      <PlayverseShell />
    </PlayverseProvider>
  )
}
