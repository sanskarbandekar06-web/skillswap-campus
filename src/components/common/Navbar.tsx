import React from 'react'
import { useAuth } from '../../context/AuthContext'

interface NavbarProps {
  onNavigate: (path: string) => void
  onOpenAuth: (mode?: 'signin' | 'signup') => void
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenAuth }) => {
  const { user } = useAuth()

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/20">
      <div className="h-16 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => onNavigate('landing')}
        >
          <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center font-bold text-lg shadow-sm">
            S
          </div>
          <span className="font-title-lg text-title-lg text-on-surface tracking-tight font-bold">
            SkillSwap <span className="text-primary-container">Campus</span>
          </span>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="font-title-lg text-sm text-primary-container font-semibold transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="font-body-md text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Explore Skills
          </button>
          <a
            href="#how-it-works"
            className="font-body-md text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            How It Works
          </a>
          <a
            href="#community"
            className="font-body-md text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Community
          </a>
          <a
            href="#about"
            className="font-body-md text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            About
          </a>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-4">
          {user ? (
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2.5 bg-surface-container-lowest px-3 py-1.5 rounded-xl border border-outline-variant/30 hover:bg-surface-container transition-all shadow-sm"
            >
              <img
                src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                alt={user.full_name}
                className="w-7 h-7 rounded-full object-cover"
              />
              <span className="text-xs font-semibold text-on-surface">Go to Dashboard</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="font-title-lg text-sm text-on-surface-variant hover:text-on-surface transition-colors px-3 py-2 font-medium"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="bg-primary-container text-on-primary font-title-lg text-sm px-4 py-2 rounded-lg hover:bg-primary transition-colors shadow-sm font-semibold"
              >
                Get Started Free
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
