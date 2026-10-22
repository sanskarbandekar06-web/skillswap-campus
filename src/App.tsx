import React, { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import { Toast } from './components/common/Toast'
import { LandingPage } from './pages/LandingPage'
import { DashboardPage } from './pages/DashboardPage'
import { ExploreSkillsPage } from './pages/ExploreSkillsPage'
import { ExchangesCalendarPage } from './pages/ExchangesCalendarPage'
import { MessagesPage } from './pages/MessagesPage'
import { MySkillsPage } from './pages/MySkillsPage'
import { PortfolioPage } from './pages/PortfolioPage'
import { SettingsPage } from './pages/SettingsPage'
import { AuthModal } from './components/auth/AuthModal'

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth()
  const [currentRoute, setCurrentRoute] = useState<string>('landing')
  const [authModalState, setAuthModalState] = useState<{
    isOpen: boolean
    tab: 'signin' | 'signup' | 'reset'
  }>({
    isOpen: false,
    tab: 'signin'
  })

  // Hash-based route listener for bookmarkable navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '')
      if (hash) {
        setCurrentRoute(hash)
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const navigate = (path: string) => {
    // Protected routes check
    const protectedRoutes = ['dashboard', 'my-skills', 'matches', 'exchanges', 'messages', 'calendar', 'portfolio', 'settings']
    if (protectedRoutes.includes(path) && !user) {
      setAuthModalState({ isOpen: true, tab: 'signin' })
      return
    }

    setCurrentRoute(path)
    window.location.hash = `#/${path}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthModalState({ isOpen: true, tab: mode })
  }

  return (
    <div className="min-h-screen bg-surface">
      {currentRoute === 'landing' && (
        <LandingPage onNavigate={navigate} onOpenAuth={openAuth} />
      )}

      {currentRoute === 'dashboard' && (
        <DashboardPage onNavigate={navigate} />
      )}

      {(currentRoute === 'explore' || currentRoute === 'matches') && (
        <ExploreSkillsPage onNavigate={navigate} />
      )}

      {(currentRoute === 'exchanges' || currentRoute === 'calendar') && (
        <ExchangesCalendarPage onNavigate={navigate} />
      )}

      {currentRoute === 'messages' && (
        <MessagesPage onNavigate={navigate} />
      )}

      {currentRoute === 'my-skills' && (
        <MySkillsPage onNavigate={navigate} />
      )}

      {currentRoute === 'portfolio' && (
        <PortfolioPage onNavigate={navigate} />
      )}

      {currentRoute === 'settings' && (
        <SettingsPage onNavigate={navigate} />
      )}

      {/* Global Modals */}
      <AuthModal
        isOpen={authModalState.isOpen}
        initialTab={authModalState.tab}
        onClose={() => setAuthModalState({ isOpen: false, tab: 'signin' })}
        onSuccess={() => {
          navigate('dashboard')
        }}
      />

      <Toast />
    </div>
  )
}

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App
