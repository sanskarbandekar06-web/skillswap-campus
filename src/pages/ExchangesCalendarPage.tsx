import React, { useState } from 'react'
import { Sidebar } from '../components/common/Sidebar'
import { Header } from '../components/common/Header'
import { InteractiveCalendar } from '../components/calendar/InteractiveCalendar'
import { ScheduleSessionModal } from '../components/exchanges/ScheduleSessionModal'
import { ReviewModal } from '../components/reviews/ReviewModal'
import { CreateSkillModal } from '../components/skills/CreateSkillModal'
import { useAuth } from '../context/AuthContext'
import { sessionService } from '../services/sessionService'
import { exchangeService } from '../services/exchangeService'
import { Session } from '../types/database.types'

interface ExchangesCalendarPageProps {
  onNavigate: (path: string) => void
}

export const ExchangesCalendarPage: React.FC<ExchangesCalendarPageProps> = ({ onNavigate }) => {
  const { user, refreshProfile } = useAuth()
  const [tab, setTab] = useState<'active' | 'pending' | 'completed' | 'archived'>('active')
  const [isScheduleOpen, setIsScheduleOpen] = useState(false)
  const [isListSkillOpen, setIsListSkillOpen] = useState(false)

  // Review modal state
  const [reviewSession, setReviewSession] = useState<{ id: string; recipientId: string; recipientName: string } | null>(null)

  const sessions = user ? sessionService.getUserSessions(user.id) : []
  const { incoming, outgoing } = user ? exchangeService.getUserRequests(user.id) : { incoming: [], outgoing: [] }

  const activeSessions = sessions.filter((s) => s.status !== 'completed' && s.status !== 'cancelled')
  const completedSessions = sessions.filter((s) => s.status === 'completed')
  const pendingRequests = [...incoming, ...outgoing].filter((r) => r.status === 'pending')

  const handleCompleteSession = (session: Session) => {
    exchangeService.completeExchange(session.id)
    refreshProfile()

    const partnerId = session.host_id === user?.id ? session.participant_id : session.host_id
    const partnerName = session.partner?.full_name || 'Student Partner'
    setReviewSession({
      id: session.id,
      recipientId: partnerId,
      recipientName: partnerName
    })
  }

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen">
      <Sidebar
        currentPath="exchanges"
        onNavigate={onNavigate}
        onOpenListSkill={() => setIsListSkillOpen(true)}
      />

      <div className="pl-64">
        <Header
          onOpenListSkill={() => setIsListSkillOpen(true)}
          onNavigate={onNavigate}
        />

        <main className="relative pt-20 w-full min-h-screen bg-surface px-8 py-6">
          <div className="max-w-7xl mx-auto flex flex-col w-full">
            {/* Top Navigation & Header Row */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                    Academic Semester Fall '26
                  </span>
                  <span className="font-label-sm text-xs text-on-surface-variant">• 1:1 Reciprocal Learning</span>
                </div>
                <h1 className="font-headline-lg text-3xl font-extrabold text-on-surface tracking-tight">
                  My Skill Exchanges & Schedule
                </h1>
                <p className="font-body-md text-sm text-on-surface-variant max-w-2xl">
                  Track active partnerships, upcoming 1-on-1 sessions, and log completed learning hours.
                </p>
              </div>

              {/* Quick Action Button */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsScheduleOpen(true)}
                  className="flex items-center gap-2 bg-primary-container text-on-primary px-4 py-2.5 rounded-xl font-semibold text-sm shadow-sm hover:opacity-95 transition-all"
                >
                  <span className="material-symbols-outlined text-lg">more_time</span>
                  <span>+ Propose New Session Time</span>
                </button>
              </div>
            </div>

            {/* Status Filter Tabs */}
            <div className="flex items-center justify-between overflow-x-auto pb-4 gap-2 mb-4">
              <div className="flex items-center gap-2 min-w-max bg-surface-container-low p-1.5 rounded-xl border border-outline-variant/20">
                <button
                  type="button"
                  onClick={() => setTab('active')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    tab === 'active'
                      ? 'bg-surface-container-lowest text-primary-container shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>Active & Upcoming</span>
                  <span className="bg-primary-container/10 text-primary-container px-2 py-0.5 rounded-full text-[10px]">
                    {activeSessions.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('pending')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    tab === 'pending'
                      ? 'bg-surface-container-lowest text-primary-container shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>Pending Requests</span>
                  <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full text-[10px]">
                    {pendingRequests.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('completed')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    tab === 'completed'
                      ? 'bg-surface-container-lowest text-primary-container shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>Completed & Reviewed</span>
                  <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full text-[10px]">
                    {completedSessions.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('archived')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    tab === 'archived'
                      ? 'bg-surface-container-lowest text-primary-container shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>Archived</span>
                </button>
              </div>

              <div className="hidden xl:flex items-center gap-2 text-on-surface-variant text-xs font-medium pr-1">
                <span className="material-symbols-outlined text-base text-secondary">verified</span>
                <span>All meetings count towards Campus Credit Portfolio</span>
              </div>
            </div>

            {/* Main Dual View Layout (60% / 40%) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
              {/* Left Column: Interactive Session & Exchange Cards (7 cols) */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                {tab === 'active' && (
                  activeSessions.length === 0 ? (
                    <div className="text-center py-12 bg-surface-container-lowest rounded-2xl border border-dashed border-outline-variant/30 p-8">
                      <span className="material-symbols-outlined text-4xl text-outline mb-2">event_available</span>
                      <h3 className="text-base font-bold text-on-surface">No active exchanges right now</h3>
                      <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-1 mb-4">
                        Explore student listings or accept an incoming request to start your next 1:1 learning swap.
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('explore')}
                        className="px-4 py-2 bg-primary-container text-on-primary text-xs font-semibold rounded-xl shadow-xs"
                      >
                        Find a Skill Partner
                      </button>
                    </div>
                  ) : (
                    activeSessions.map((s) => (
                      <article
                        key={s.id}
                        className="relative flex flex-col bg-surface-container-lowest rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 group overflow-hidden"
                      >
                        <div className="absolute -right-16 -top-16 w-36 h-36 rounded-full bg-secondary-container/40 blur-2xl pointer-events-none"></div>

                        {/* Card Header: Partner profile + Status Badge */}
                        <div className="flex items-start justify-between gap-4 pb-4">
                          <div className="flex items-center gap-3.5">
                            <div className="relative">
                              <img
                                src={s.partner?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                                alt={s.partner?.full_name}
                                className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-container/20"
                              />
                              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-secondary flex items-center justify-center">
                                <span className="material-symbols-outlined text-[10px] text-on-secondary">check</span>
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <h3 className="text-base font-bold text-on-surface">{s.partner?.full_name || 'Rohan Verma'}</h3>
                                <span className="text-[10px] font-bold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-md">
                                  {s.partner?.major ? s.partner.major.split(' ')[0] : 'DTU'}
                                </span>
                              </div>
                              <span className="text-xs text-on-surface-variant flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                                  star
                                </span>
                                {(s.partner?.rating_avg || 4.95).toFixed(2)} ({s.partner?.rating_count || 14} peer reviews) • Verified Member
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                            <span className="material-symbols-outlined text-sm">event_available</span>
                            <span>Confirmed</span>
                          </div>
                        </div>

                        {/* Reciprocal Exchange Matrix Banner */}
                        <div className="bg-surface-container-low rounded-xl p-4 my-2 flex flex-col md:flex-row items-center justify-between gap-3 border border-outline-variant/20">
                          <div className="flex items-center gap-2.5 w-full md:w-auto">
                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-secondary text-on-secondary text-xs">
                              <span className="material-symbols-outlined text-base">school</span>
                            </span>
                            <div className="flex flex-col">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                                You Teach (30m)
                              </span>
                              <span className="text-sm font-bold text-on-surface">React Hooks & State</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container text-on-surface-variant rotate-90 md:rotate-0">
                            <span className="material-symbols-outlined text-sm">sync_alt</span>
                          </div>

                          <div className="flex items-center gap-2.5 w-full md:w-auto">
                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-container text-on-primary text-xs">
                              <span className="material-symbols-outlined text-base">bolt</span>
                            </span>
                            <div className="flex flex-col">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                                You Learn (30m)
                              </span>
                              <span className="text-sm font-bold text-on-surface">Figma Design Systems</span>
                            </div>
                          </div>
                        </div>

                        {/* Session Date & Location details */}
                        <div className="py-2 flex flex-wrap items-center justify-between gap-3 text-xs text-on-surface-variant">
                          <span className="flex items-center gap-1 font-semibold">
                            <span className="material-symbols-outlined text-sm text-outline">schedule</span>
                            {new Date(s.scheduled_at).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })} at{' '}
                            {new Date(s.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          <span className="flex items-center gap-1 font-semibold text-secondary">
                            <span className="material-symbols-outlined text-sm">
                              {s.format.includes('In-Person') ? 'location_on' : 'videocam'}
                            </span>
                            {s.location_or_url || s.format}
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => onNavigate('messages')}
                            className="px-3.5 py-2 rounded-xl border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container flex items-center gap-1.5"
                          >
                            <span className="material-symbols-outlined text-sm">chat</span>
                            <span>Message Partner</span>
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setIsScheduleOpen(true)}
                              className="px-3.5 py-2 rounded-xl border border-outline-variant text-xs font-semibold hover:bg-surface-container"
                            >
                              Reschedule
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCompleteSession(s)}
                              className="px-4 py-2 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:bg-on-secondary-fixed-variant shadow-xs flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-xs">check</span>
                              <span>Complete & Review</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))
                  )
                )}

                {tab === 'pending' && (
                  <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30">
                    <h3 className="text-base font-bold text-on-surface mb-3">Pending Proposals</h3>
                    <p className="text-xs text-outline mb-4">View and respond to pending swap invitations.</p>
                    {pendingRequests.length === 0 ? (
                      <p className="text-xs text-outline py-4">No pending barter proposals.</p>
                    ) : (
                      <div className="space-y-3">
                        {pendingRequests.map((r) => (
                          <div key={r.id} className="p-3 bg-surface-container-low rounded-xl flex items-center justify-between">
                            <div>
                              <span className="text-xs font-bold text-on-surface block">
                                Trade {r.offered_skill_name} ↔ {r.requested_skill_name}
                              </span>
                              <span className="text-[11px] text-outline">Format: {r.preferred_format}</span>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                              {r.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {tab === 'completed' && (
                  <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30">
                    <h3 className="text-base font-bold text-on-surface mb-3">Completed Barters</h3>
                    {completedSessions.length === 0 ? (
                      <p className="text-xs text-outline py-4">No completed sessions logged yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {completedSessions.map((s) => (
                          <div key={s.id} className="p-3.5 bg-surface-container-low rounded-xl flex items-center justify-between">
                            <div>
                              <span className="text-xs font-bold text-on-surface block">{s.title}</span>
                              <span className="text-[11px] text-outline">
                                Completed with {s.partner?.full_name || 'Peer'}
                              </span>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface text-[10px] font-bold flex items-center gap-1">
                              <span className="material-symbols-outlined text-xs text-secondary">verified</span>
                              Verified Swap
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {tab === 'archived' && (
                  <div className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/30 text-center">
                    <p className="text-xs text-outline">No archived exchange agreements.</p>
                  </div>
                )}
              </div>

              {/* Right Column: Month Calendar (5 cols) */}
              <div className="lg:col-span-5">
                <InteractiveCalendar
                  sessions={sessions}
                  onOpenScheduleModal={() => setIsScheduleOpen(true)}
                  onCompleteSession={(id) => {
                    const found = sessions.find((s) => s.id === id)
                    if (found) handleCompleteSession(found)
                  }}
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <ScheduleSessionModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        onSuccess={() => refreshProfile()}
      />

      <CreateSkillModal
        isOpen={isListSkillOpen}
        onClose={() => setIsListSkillOpen(false)}
        onSuccess={() => refreshProfile()}
      />

      {reviewSession && (
        <ReviewModal
          isOpen={true}
          exchangeId={reviewSession.id}
          recipientId={reviewSession.recipientId}
          recipientName={reviewSession.recipientName}
          onClose={() => setReviewSession(null)}
          onSuccess={() => refreshProfile()}
        />
      )}
    </div>
  )
}
