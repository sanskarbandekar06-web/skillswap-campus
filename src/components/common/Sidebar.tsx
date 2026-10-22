import React from 'react'
import { useAuth } from '../../context/AuthContext'

interface SidebarProps {
  currentPath: string
  onNavigate: (path: string) => void
  onOpenListSkill: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPath, onNavigate }) => {
  const { signOut } = useAuth()

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: 'space_dashboard' },
    { id: 'explore', label: 'Explore Skills', icon: 'explore' },
    { id: 'my-skills', label: 'My Skills', icon: 'psychology' },
    { id: 'matches', label: 'Matches', icon: 'auto_awesome', badge: '4 New' },
    { id: 'exchanges', label: 'My Exchanges', icon: 'sync_alt' },
    { id: 'messages', label: 'Messages', icon: 'chat_bubble' },
    { id: 'calendar', label: 'Calendar', icon: 'calendar_today' },
    { id: 'portfolio', label: 'Portfolio', icon: 'verified_user' }
  ]

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest border-r border-outline-variant/30 z-50 flex flex-col justify-between py-5 select-none">
      <div className="flex flex-col gap-6">
        {/* Brand Header */}
        <div
          className="px-6 flex items-center gap-3 cursor-pointer"
          onClick={() => onNavigate('landing')}
          title="Return to Home Landing"
        >
          <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center font-bold text-lg shadow-sm">
            S
          </div>
          <div className="flex flex-col">
            <span className="font-title-lg text-title-lg text-on-surface leading-tight font-bold">SkillSwap</span>
            <span className="font-label-sm text-[10px] text-primary-container tracking-wider uppercase font-semibold">
              Campus Network
            </span>
          </div>
        </div>

        {/* Active Campus Hub Pill */}
        <div className="mx-4 p-3 bg-surface-container-low rounded-xl flex items-center justify-between border border-outline-variant/20">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="material-symbols-outlined text-secondary text-lg">school</span>
            <div className="flex flex-col truncate">
              <span className="font-label-sm text-[10px] text-on-surface-variant uppercase font-medium">Active Campus</span>
              <span className="font-body-sm text-xs text-on-surface font-semibold truncate">Delhi Tech Campus</span>
            </div>
          </div>
          <span className="material-symbols-outlined text-outline text-base">expand_more</span>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1 px-3">
          {navItems.map((item) => {
            const isActive = currentPath === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left w-full ${
                  isActive
                    ? 'bg-primary-container text-on-primary font-title-lg shadow-sm'
                    : 'font-body-md text-body-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
                {item.badge && (
                  <span
                    className={`ml-auto font-label-sm text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-on-primary/20 text-on-primary'
                        : 'bg-secondary-container text-on-secondary-container'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div className="px-3 flex flex-col gap-1 border-t border-outline-variant/30 pt-3">
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className={`flex items-center gap-3 px-3 py-2 rounded-xl font-body-md text-body-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all text-left w-full ${
            currentPath === 'settings' ? 'bg-surface-container text-on-surface font-semibold' : ''
          }`}
        >
          <span className="material-symbols-outlined text-lg">settings</span>
          <span className="text-sm">Settings</span>
        </button>
        <button
          type="button"
          onClick={async () => {
            await signOut()
            onNavigate('landing')
          }}
          className="flex items-center gap-3 px-3 py-2 rounded-xl font-body-md text-body-md text-error hover:bg-error-container hover:text-on-error-container transition-all text-left w-full"
        >
          <span className="material-symbols-outlined text-lg">logout</span>
          <span className="text-sm font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  )
}
