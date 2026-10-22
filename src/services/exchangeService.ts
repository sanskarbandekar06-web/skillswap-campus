import { storage } from './storageService'
import { SkillExchangeRequest, Exchange, Session } from '../types/database.types'

export interface CreateProposalPayload {
  recipientId: string
  requestedSkillName: string
  offeredSkillName: string
  preferredFormat: string
  proposedDate?: string
  proposedTime?: string
  message: string
}

export const exchangeService = {
  getUserRequests(userId: string): {
    incoming: SkillExchangeRequest[]
    outgoing: SkillExchangeRequest[]
  } {
    const all = storage.getRequests()
    const profiles = storage.getProfiles()

    const enriched = all.map((req) => ({
      ...req,
      requester: profiles.find((p) => p.id === req.requester_id),
      recipient: profiles.find((p) => p.id === req.recipient_id)
    }))

    return {
      incoming: enriched.filter((r) => r.recipient_id === userId),
      outgoing: enriched.filter((r) => r.requester_id === userId)
    }
  },

  createProposal(payload: CreateProposalPayload): SkillExchangeRequest {
    const currentUserId = storage.getCurrentUserId()
    const all = storage.getRequests()
    const profiles = storage.getProfiles()
    const requester = profiles.find((p) => p.id === currentUserId)

    const newRequest: SkillExchangeRequest = {
      id: `req-${Date.now()}`,
      requester_id: currentUserId,
      recipient_id: payload.recipientId,
      requested_skill_name: payload.requestedSkillName,
      offered_skill_name: payload.offeredSkillName,
      preferred_format: payload.preferredFormat,
      proposed_date: payload.proposedDate || 'Flexible',
      proposed_time: payload.proposedTime || 'TBD',
      message: payload.message,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    all.unshift(newRequest)
    storage.saveRequests(all)

    // Create persistent notification for recipient
    const notifs = storage.getNotifications()
    notifs.unshift({
      id: `notif-${Date.now()}`,
      recipient_id: payload.recipientId,
      title: 'New Reciprocal Swap Request',
      message: `${requester?.full_name || 'A student'} proposed a swap: learn "${payload.requestedSkillName}" in return for "${payload.offeredSkillName}".`,
      event_type: 'swap_request',
      related_id: newRequest.id,
      is_read: false,
      created_at: new Date().toISOString()
    })
    storage.saveNotifications(notifs)

    return newRequest
  },

  acceptRequest(requestId: string): { request: SkillExchangeRequest; exchange: Exchange; session?: Session } {
    const currentUserId = storage.getCurrentUserId()
    const all = storage.getRequests()
    const idx = all.findIndex((r) => r.id === requestId)
    if (idx === -1) throw new Error('Request not found')

    const req = all[idx]
    if (req.recipient_id !== currentUserId) {
      throw new Error('Unauthorized: only recipient can accept this request')
    }

    req.status = 'accepted'
    req.updated_at = new Date().toISOString()
    storage.saveRequests(all)

    // Create Exchange
    const exchanges: Exchange[] =
      typeof localStorage !== 'undefined'
        ? JSON.parse(localStorage.getItem('skillswap_exchanges') || '[]')
        : []
    const newExchange: Exchange = {
      id: `exchange-${Date.now()}`,
      request_id: req.id,
      student_a_id: req.requester_id,
      student_b_id: req.recipient_id,
      student_a_teaches: req.offered_skill_name,
      student_b_teaches: req.requested_skill_name,
      status: 'in_progress',
      duration_minutes: 60,
      created_at: new Date().toISOString()
    }
    exchanges.push(newExchange)
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('skillswap_exchanges', JSON.stringify(exchanges))
    }

    // Create Calendar Session
    const sessions = storage.getSessions()
    const newSession: Session = {
      id: `session-${Date.now()}`,
      exchange_id: newExchange.id,
      title: `Reciprocal Swap: ${req.offered_skill_name} ↔ ${req.requested_skill_name}`,
      host_id: req.recipient_id,
      participant_id: req.requester_id,
      scheduled_at: new Date(Date.now() + 86400000 * 2).toISOString(),
      duration_minutes: 60,
      format: (req.preferred_format.includes('In-Person') ? 'Campus In-Person' : 'Google Meet') as any,
      location_or_url: req.preferred_format.includes('In-Person') ? 'Campus Tech Library' : 'https://meet.google.com/dtu-swap-hub',
      agenda: `30 min ${req.offered_skill_name} • 30 min ${req.requested_skill_name}`,
      status: 'confirmed',
      created_at: new Date().toISOString()
    }
    sessions.unshift(newSession)
    storage.saveSessions(sessions)

    // Create Conversation if not existing
    const convos = storage.getConversations()
    let convo = convos.find(
      (c) =>
        (c.participant_one === req.requester_id && c.participant_two === req.recipient_id) ||
        (c.participant_one === req.recipient_id && c.participant_two === req.requester_id)
    )

    if (!convo) {
      convo = {
        id: `conv-${Date.now()}`,
        exchange_id: newExchange.id,
        participant_one: req.recipient_id,
        participant_two: req.requester_id,
        last_message_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        last_message: 'Exchange accepted! Say hi to kick off your skill barter.'
      }
      convos.unshift(convo)
      storage.saveConversations(convos)
    }

    // Notify requester
    const notifs = storage.getNotifications()
    const profiles = storage.getProfiles()
    const accepter = profiles.find((p) => p.id === currentUserId)
    notifs.unshift({
      id: `notif-${Date.now()}`,
      recipient_id: req.requester_id,
      title: 'Swap Request Accepted! 🎉',
      message: `${accepter?.full_name || 'Your partner'} accepted your swap proposal! A 1:1 session has been added to your calendar.`,
      event_type: 'request_accepted',
      related_id: newSession.id,
      is_read: false,
      created_at: new Date().toISOString()
    })
    storage.saveNotifications(notifs)

    return { request: req, exchange: newExchange, session: newSession }
  },

  declineRequest(requestId: string): SkillExchangeRequest {
    const currentUserId = storage.getCurrentUserId()
    const all = storage.getRequests()
    const idx = all.findIndex((r) => r.id === requestId)
    if (idx === -1) throw new Error('Request not found')

    const req = all[idx]
    if (req.recipient_id !== currentUserId) {
      throw new Error('Unauthorized: only recipient can decline this request')
    }

    req.status = 'declined'
    req.updated_at = new Date().toISOString()
    storage.saveRequests(all)

    // Notify requester
    const notifs = storage.getNotifications()
    notifs.unshift({
      id: `notif-${Date.now()}`,
      recipient_id: req.requester_id,
      title: 'Swap Request Declined',
      message: `Your swap proposal for "${req.requested_skill_name}" was declined. Feel free to explore other student listings.`,
      event_type: 'request_declined',
      related_id: req.id,
      is_read: false,
      created_at: new Date().toISOString()
    })
    storage.saveNotifications(notifs)

    return req
  },

  withdrawRequest(requestId: string): SkillExchangeRequest {
    const currentUserId = storage.getCurrentUserId()
    const all = storage.getRequests()
    const idx = all.findIndex((r) => r.id === requestId)
    if (idx === -1) throw new Error('Request not found')

    const req = all[idx]
    if (req.requester_id !== currentUserId) {
      throw new Error('Unauthorized: only requester can withdraw')
    }

    req.status = 'withdrawn'
    req.updated_at = new Date().toISOString()
    storage.saveRequests(all)
    return req
  },

  completeExchange(sessionId: string): Session {
    const sessions = storage.getSessions()
    const idx = sessions.findIndex((s) => s.id === sessionId)
    if (idx === -1) throw new Error('Session not found')

    const session = sessions[idx]
    session.status = 'completed'
    storage.saveSessions(sessions)

    // Increment swap counts for both participants
    const profiles = storage.getProfiles()
    for (const p of profiles) {
      if (p.id === session.host_id || p.id === session.participant_id) {
        p.swaps_completed = (p.swaps_completed || 0) + 1
      }
    }
    storage.saveProfiles(profiles)

    // Notify other participant to leave a review
    const currentUserId = storage.getCurrentUserId()
    const otherParticipantId = session.host_id === currentUserId ? session.participant_id : session.host_id
    const notifs = storage.getNotifications()
    notifs.unshift({
      id: `notif-${Date.now()}`,
      recipient_id: otherParticipantId,
      title: 'Exchange Completed! Leave Feedback ⭐',
      message: 'Your peer marked your reciprocal session as complete. Share a review to boost their campus rating.',
      event_type: 'review_received',
      related_id: session.id,
      is_read: false,
      created_at: new Date().toISOString()
    })
    storage.saveNotifications(notifs)

    return session
  }
}
