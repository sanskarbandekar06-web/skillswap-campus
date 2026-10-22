import React, { useState } from 'react'
import { Session } from '../../types/database.types'

interface InteractiveCalendarProps {
  sessions: Session[]
  onOpenScheduleModal: () => void
  onCompleteSession: (sessionId: string) => void
}

export const InteractiveCalendar: React.FC<InteractiveCalendarProps> = ({
  sessions,
  onOpenScheduleModal,
  onCompleteSession
}) => {
  const [selectedDay, setSelectedDay] = useState(new Date().getDate())
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  // Days in month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayIndex = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7 // Mon = 0

  // Find sessions for selected day
  const sessionsOnSelectedDay = sessions.filter((s) => {
    const d = new Date(s.scheduled_at)
    return (
      d.getFullYear() === currentYear &&
      d.getMonth() === currentMonth &&
      d.getDate() === selectedDay
    )
  })

  // Has session helper
  const hasSessionOnDay = (day: number) => {
    return sessions.some((s) => {
      const d = new Date(s.scheduled_at)
      return (
        d.getFullYear() === currentYear &&
        d.getMonth() === currentMonth &&
        d.getDate() === day
      )
    })
  }

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear((y) => y - 1)
    } else {
      setCurrentMonth((m) => m - 1)
    }
  }

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear((y) => y + 1)
    } else {
      setCurrentMonth((m) => m + 1)
    }
  }

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-outline-variant/20 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="font-label-sm text-xs text-secondary font-bold uppercase tracking-wider">
              1:1 Campus Barter Calendar
            </span>
          </div>
          <h2 className="font-headline-lg text-2xl font-bold text-on-surface">
            {monthNames[currentMonth]} {currentYear}
          </h2>
          <p className="text-xs text-on-surface-variant">
            Click on any date to inspect scheduled reciprocal knowledge sessions.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={prevMonth}
            className="p-2 rounded-xl border border-outline-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-base">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="p-2 rounded-xl border border-outline-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
          <button
            type="button"
            onClick={onOpenScheduleModal}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            <span>Add Session</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Month Calendar Grid (7 columns) */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-7 text-center text-xs font-bold text-on-surface-variant mb-2">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {/* Empty prefix cells */}
            {Array.from({ length: firstDayIndex }).map((_, idx) => (
              <div key={`empty-${idx}`} className="h-12 sm:h-14 rounded-xl bg-surface-container-low/30 opacity-40"></div>
            ))}

            {/* Days in month */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1
              const isSelected = day === selectedDay
              const hasSession = hasSessionOnDay(day)

              return (
                <button
                  key={`day-${day}`}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`h-12 sm:h-14 rounded-xl flex flex-col items-center justify-between p-1.5 transition-all text-left relative ${
                    isSelected
                      ? 'bg-primary-container text-on-primary font-bold shadow-md ring-2 ring-primary-container/40'
                      : 'hover:bg-surface-container-low bg-surface-container-lowest border border-outline-variant/30 text-on-surface'
                  }`}
                >
                  <span className="text-xs font-semibold leading-tight">{day}</span>
                  {hasSession && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? 'bg-secondary-fixed' : 'bg-secondary'
                      } animate-pulse`}
                      title="Session scheduled"
                    ></span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Day Agenda Timeline (5 columns) */}
        <div className="lg:col-span-5 bg-surface-container-low/70 rounded-2xl p-5 border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant/20">
              <span className="text-xs font-bold text-on-surface">
                Agenda for {monthNames[currentMonth]} {selectedDay}, {currentYear}
              </span>
              <span className="text-[10px] text-outline uppercase font-semibold">
                {sessionsOnSelectedDay.length} session{sessionsOnSelectedDay.length === 1 ? '' : 's'}
              </span>
            </div>

            {sessionsOnSelectedDay.length === 0 ? (
              <div className="text-center py-10">
                <span className="material-symbols-outlined text-3xl text-outline mb-1">event_available</span>
                <p className="text-xs text-on-surface-variant font-medium">Free study slot</p>
                <p className="text-[11px] text-outline mt-0.5">No skill barters booked on this day.</p>
                <button
                  type="button"
                  onClick={onOpenScheduleModal}
                  className="mt-3 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-xs text-primary font-semibold hover:bg-surface-container"
                >
                  + Book a swap for this date
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {sessionsOnSelectedDay.map((s) => (
                  <div
                    key={s.id}
                    className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold">
                        {s.format}
                      </span>
                      <span className="text-[11px] font-bold text-outline">
                        {new Date(s.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({s.duration_minutes}m)
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-on-surface mb-1">{s.title}</h4>

                    <p className="text-[11px] text-on-surface-variant mb-2">
                      Location / Link:{' '}
                      <span className="font-semibold text-secondary">{s.location_or_url || s.format}</span>
                    </p>

                    {s.agenda && (
                      <p className="text-[11px] text-outline italic bg-surface-container-low p-2 rounded-lg mb-3">
                        {s.agenda}
                      </p>
                    )}

                    <div className="flex items-center gap-2">
                      {s.format.includes('Google Meet') || s.location_or_url?.includes('http') ? (
                        <a
                          href={s.location_or_url || 'https://meet.google.com'}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold text-center hover:bg-on-primary-fixed-variant transition-colors"
                        >
                          Join Call
                        </a>
                      ) : (
                        <div className="flex-1 py-1.5 rounded-lg bg-surface-container text-on-surface text-[11px] font-semibold text-center">
                          Campus In-Person
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => onCompleteSession(s.id)}
                        className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary text-xs font-bold hover:bg-on-secondary-fixed-variant"
                      >
                        Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
