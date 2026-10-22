import { storage } from './storageService'
import { Session } from '../types/database.types'

export const sessionService = {
  getUserSessions(userId: string): Session[] {
    const all = storage.getSessions()
    const profiles = storage.getProfiles()

    return all
      .filter((s) => s.host_id === userId || s.participant_id === userId)
      .map((s) => {
        const otherId = s.host_id === userId ? s.participant_id : s.host_id
        return {
          ...s,
          partner: profiles.find((p) => p.id === otherId)
        }
      })
      .sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime())
  },

  proposeNewSessionTime(payload: {
    exchangeId?: string
    partnerId: string
    title: string
    scheduledAt: string
    format: 'Campus In-Person' | 'Google Meet' | 'Hybrid'
    locationOrUrl?: string
    agenda?: string
  }): Session {
    const currentUserId = storage.getCurrentUserId()
    const sessions = storage.getSessions()

    const newSession: Session = {
      id: `session-${Date.now()}`,
      exchange_id: payload.exchangeId || `exchange-${Date.now()}`,
      title: payload.title,
      host_id: currentUserId,
      participant_id: payload.partnerId,
      scheduled_at: payload.scheduledAt,
      duration_minutes: 60,
      format: payload.format,
      location_or_url: payload.locationOrUrl || (payload.format.includes('In-Person') ? 'Campus Tech Library' : 'https://meet.google.com/dtu-swap'),
      agenda: payload.agenda || '1:1 Peer Knowledge Exchange',
      status: 'confirmed',
      created_at: new Date().toISOString()
    }

    sessions.unshift(newSession)
    storage.saveSessions(sessions)

    // Notify partner
    const notifs = storage.getNotifications()
    const profiles = storage.getProfiles()
    const me = profiles.find((p) => p.id === currentUserId)
    notifs.unshift({
      id: `notif-${Date.now()}`,
      recipient_id: payload.partnerId,
      title: 'New Session Scheduled 📅',
      message: `${me?.full_name || 'Your partner'} scheduled a session: "${payload.title}" for ${new Date(payload.scheduledAt).toLocaleDateString()}.`,
      event_type: 'session_scheduled',
      related_id: newSession.id,
      is_read: false,
      created_at: new Date().toISOString()
    })
    storage.saveNotifications(notifs)

    return newSession
  },

  rescheduleSession(sessionId: string, newDateIso: string): Session {
    const sessions = storage.getSessions()
    const idx = sessions.findIndex((s) => s.id === sessionId)
    if (idx === -1) throw new Error('Session not found')

    sessions[idx].scheduled_at = newDateIso
    sessions[idx].status = 'rescheduled'
    storage.saveSessions(sessions)

    const currentUserId = storage.getCurrentUserId()
    const s = sessions[idx]
    const partnerId = s.host_id === currentUserId ? s.participant_id : s.host_id

    const notifs = storage.getNotifications()
    notifs.unshift({
      id: `notif-${Date.now()}`,
      recipient_id: partnerId,
      title: 'Session Rescheduled ⏰',
      message: `Session "${s.title}" has been moved to ${new Date(newDateIso).toLocaleDateString()}.`,
      event_type: 'session_scheduled',
      related_id: s.id,
      is_read: false,
      created_at: new Date().toISOString()
    })
    storage.saveNotifications(notifs)

    return sessions[idx]
  },

  cancelSession(sessionId: string): Session {
    const sessions = storage.getSessions()
    const idx = sessions.findIndex((s) => s.id === sessionId)
    if (idx === -1) throw new Error('Session not found')

    sessions[idx].status = 'cancelled'
    storage.saveSessions(sessions)
    return sessions[idx]
  }
}
