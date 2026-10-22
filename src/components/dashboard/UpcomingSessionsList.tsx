import React from 'react'
import { Session } from '../../types/database.types'

interface UpcomingSessionsListProps {
  sessions: Session[]
  onCompleteSession: (sessionId: string) => void
  onRescheduleSession: (session: Session) => void
  onNavigateToCalendar: () => void
}

export const UpcomingSessionsList: React.FC<UpcomingSessionsListProps> = ({
  sessions,
  onCompleteSession,
  onRescheduleSession,
  onNavigateToCalendar
}) => {
  const activeSessions = sessions.filter((s) => s.status !== 'completed' && s.status !== 'cancelled')

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant/20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
            <span className="material-symbols-outlined text-lg">calendar_month</span>
          </div>
          <div>
            <h3 className="font-headline-lg text-lg font-bold text-on-surface">Upcoming 1:1 Sessions</h3>
            <span className="text-xs text-on-surface-variant font-medium">Scheduled peer knowledge trades</span>
          </div>
        </div>
        <button
          type="button"
          onClick={onNavigateToCalendar}
          className="text-xs text-primary font-bold hover:underline"
        >
          View Full Calendar →
        </button>
      </div>

      {activeSessions.length === 0 ? (
        <div className="text-center py-8 bg-surface-container-low/40 rounded-xl border border-dashed border-outline-variant/40">
          <span className="material-symbols-outlined text-3xl text-outline mb-1">event_busy</span>
          <p className="text-xs text-on-surface-variant font-medium">No upcoming sessions scheduled yet</p>
          <p className="text-[11px] text-outline mt-0.5">Accept an incoming request or propose a swap to book time.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeSessions.map((session) => {
            const date = new Date(session.scheduled_at)
            const dateStr = date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
            const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

            return (
              <div
                key={session.id}
                className="p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-outline-variant transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-surface-container-lowest text-primary font-bold shadow-xs border border-outline-variant/20">
                    <span className="text-[10px] uppercase font-bold text-secondary">
                      {date.toLocaleDateString(undefined, { month: 'short' })}
                    </span>
                    <span className="text-base font-extrabold leading-none">{date.getDate()}</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-on-surface">{session.title}</h4>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold">
                        {session.status === 'rescheduled' ? 'Rescheduled' : 'Confirmed'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant">
                      <span className="flex items-center gap-1 font-medium">
                        <span className="material-symbols-outlined text-sm text-outline">schedule</span>
                        {dateStr} at {timeStr} ({session.duration_minutes}m)
                      </span>
                      <span className="flex items-center gap-1 font-medium">
                        <span className="material-symbols-outlined text-sm text-secondary">
                          {session.format.includes('In-Person') ? 'location_on' : 'videocam'}
                        </span>
                        {session.location_or_url || session.format}
                      </span>
                    </div>

                    {session.partner && (
                      <p className="text-[11px] text-outline mt-1">
                        Swap partner: <span className="font-semibold text-on-surface">{session.partner.full_name}</span> ({session.partner.institution.split('(')[0]})
                      </p>
                    )}
                  </div>
                </div>

                {/* Session Actions */}
                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    type="button"
                    onClick={() => onRescheduleSession(session)}
                    className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-xs font-semibold text-on-surface-variant"
                  >
                    Reschedule
                  </button>
                  <button
                    type="button"
                    onClick={() => onCompleteSession(session.id)}
                    className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary hover:bg-on-secondary-fixed-variant text-xs font-bold shadow-xs flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">check</span>
                    <span>Mark Completed</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
