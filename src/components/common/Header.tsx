import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'

interface HeaderProps {
  onOpenListSkill: () => void
  onSearchChange?: (val: string) => void
  onNavigate: (path: string) => void
}

export const Header: React.FC<HeaderProps> = ({ onOpenListSkill, onSearchChange, onNavigate }) => {
  const { user, allProfiles, switchPersona } = useAuth()
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showPersonaMenu, setShowPersonaMenu] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchVal(e.target.value)
    if (onSearchChange) onSearchChange(e.target.value)
  }

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 z-40 px-8 flex items-center justify-between">
      {/* Omnisearch */}
      <div className="flex-1 max-w-md">
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-outline text-lg pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchVal}
            onChange={handleSearch}
            placeholder="Search skills, students, topics..."
            className="w-full h-10 pl-10 pr-4 bg-surface-container-lowest rounded-lg border border-outline-variant/40 text-on-surface placeholder:text-outline text-sm focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all"
          />
        </div>
      </div>

      {/* Right Action Stack */}
      <div className="flex items-center gap-4">
        {/* List a Skill Button */}
        <button
          type="button"
          onClick={onOpenListSkill}
          className="flex items-center gap-2 bg-secondary text-on-secondary px-3.5 py-2 rounded-lg font-semibold text-sm hover:bg-on-secondary-fixed-variant transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>List a Skill</span>
        </button>

        {/* Notifications Icon & Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors"
            title="Notifications"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 bg-error text-on-error rounded-full text-[10px] font-bold flex items-center justify-center ring-2 ring-surface">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-surface-container-lowest rounded-2xl shadow-xl border border-outline-variant/30 p-4 z-50 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-on-surface">Campus Notifications</span>
                  {unreadCount > 0 && (
                    <span className="bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded-full text-[10px] font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="text-xs text-primary hover:underline font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto space-y-2">
                {notifications.length === 0 ? (
                  <p className="text-center text-xs text-outline py-6">No notifications yet</p>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        markAsRead(notif.id)
                        setShowNotifications(false)
                        if (notif.event_type === 'swap_request' || notif.event_type === 'request_accepted') {
                          onNavigate('exchanges')
                        } else if (notif.event_type === 'new_message') {
                          onNavigate('messages')
                        } else if (notif.event_type === 'session_scheduled') {
                          onNavigate('calendar')
                        }
                      }}
                      className={`p-3 rounded-xl cursor-pointer transition-all ${
                        notif.is_read
                          ? 'bg-surface-container-low/50 hover:bg-surface-container'
                          : 'bg-primary-fixed/20 hover:bg-primary-fixed/30 border border-primary-container/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-on-surface">{notif.title}</span>
                        <span className="text-[10px] text-outline">
                          {new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-outline-variant/40"></div>

        {/* Persona Switcher / Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowPersonaMenu(!showPersonaMenu)}
            className="flex items-center gap-3 pl-1 text-left cursor-pointer hover:opacity-90 transition-opacity"
            title="Click to switch student persona or view profile"
          >
            <img
              src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
              alt={user?.full_name || 'Profile'}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-container/20"
            />
            <div className="hidden md:flex flex-col text-left">
              <span className="font-semibold text-sm text-on-surface leading-tight">
                {user?.full_name || 'Aditi Rao'}
              </span>
              <span className="text-[11px] text-on-surface-variant font-medium">
                {user?.major ? user.major.split(' ')[0] : 'Student'} • Verified
              </span>
            </div>
            <span className="material-symbols-outlined text-outline text-base">arrow_drop_down</span>
          </button>

          {/* Persona Switcher Dropdown */}
          {showPersonaMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-surface-container-lowest rounded-2xl shadow-xl border border-outline-variant/30 p-3 z-50 animate-fade-in">
              <div className="px-2 py-1.5 border-b border-outline-variant/20 mb-2">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider block">
                  Switch Active Student
                </span>
                <span className="text-[11px] text-outline">
                  Test two-way barter flows between campus peers
                </span>
              </div>

              <div className="space-y-1">
                {allProfiles.map((p) => {
                  const isCurrent = p.id === user?.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        switchPersona(p.id)
                        setShowPersonaMenu(false)
                      }}
                      className={`flex items-center gap-3 w-full p-2 rounded-xl text-left transition-colors ${
                        isCurrent
                          ? 'bg-primary-container text-on-primary font-semibold'
                          : 'hover:bg-surface-container text-on-surface'
                      }`}
                    >
                      <img
                        src={p.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt={p.full_name}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <div className="flex flex-col truncate">
                        <span className="text-xs font-semibold truncate">{p.full_name}</span>
                        <span className={`text-[10px] truncate ${isCurrent ? 'text-on-primary/80' : 'text-outline'}`}>
                          {p.institution.split('(')[0]}
                        </span>
                      </div>
                      {isCurrent && (
                        <span className="material-symbols-outlined text-sm ml-auto">check</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
