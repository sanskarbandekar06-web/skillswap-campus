import { storage } from './storageService'
import { Conversation, Message } from '../types/database.types'

export const messageService = {
  getUserConversations(userId: string): Conversation[] {
    const convos = storage.getConversations()
    const profiles = storage.getProfiles()
    const allMessages = storage.getMessages()

    return convos
      .filter((c) => c.participant_one === userId || c.participant_two === userId)
      .map((c) => {
        const partnerId = c.participant_one === userId ? c.participant_two : c.participant_one
        const partner = profiles.find((p) => p.id === partnerId)
        const unreadCount = allMessages.filter(
          (m) => m.conversation_id === c.id && m.sender_id !== userId && !m.is_read
        ).length

        return {
          ...c,
          partner,
          unread_count: unreadCount
        }
      })
      .sort((a, b) => new Date(b.last_message_at).getTime() - new Date(a.last_message_at).getTime())
  },

  getMessages(conversationId: string): Message[] {
    const currentUserId = storage.getCurrentUserId()
    const messages = storage.getMessages().filter((m) => m.conversation_id === conversationId)
    const profiles = storage.getProfiles()

    // Mark unread messages as read
    const allMessages = storage.getMessages()
    let updated = false
    for (const m of allMessages) {
      if (m.conversation_id === conversationId && m.sender_id !== currentUserId && !m.is_read) {
        m.is_read = true
        updated = true
      }
    }
    if (updated) {
      storage.saveMessages(allMessages)
    }

    return messages.map((m) => ({
      ...m,
      sender: profiles.find((p) => p.id === m.sender_id)
    }))
  },

  sendMessage(conversationId: string, content: string): Message {
    const currentUserId = storage.getCurrentUserId()
    const allMessages = storage.getMessages()
    const profiles = storage.getProfiles()
    const convos = storage.getConversations()

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversation_id: conversationId,
      sender_id: currentUserId,
      content,
      is_read: false,
      created_at: new Date().toISOString()
    }

    allMessages.push(newMsg)
    storage.saveMessages(allMessages)

    // Update conversation last message timestamp & text
    const cIdx = convos.findIndex((c) => c.id === conversationId)
    if (cIdx >= 0) {
      convos[cIdx].last_message = content
      convos[cIdx].last_message_at = new Date().toISOString()
      storage.saveConversations(convos)

      // Notify recipient
      const recipientId =
        convos[cIdx].participant_one === currentUserId
          ? convos[cIdx].participant_two
          : convos[cIdx].participant_one

      const notifs = storage.getNotifications()
      const me = profiles.find((p) => p.id === currentUserId)
      notifs.unshift({
        id: `notif-${Date.now()}`,
        recipient_id: recipientId,
        title: `Message from ${me?.full_name || 'Partner'}`,
        message: content.length > 60 ? content.slice(0, 57) + '...' : content,
        event_type: 'new_message',
        related_id: conversationId,
        is_read: false,
        created_at: new Date().toISOString()
      })
      storage.saveNotifications(notifs)
    }

    return {
      ...newMsg,
      sender: profiles.find((p) => p.id === currentUserId)
    }
  },

  getOrCreateConversationWith(partnerId: string): Conversation {
    const currentUserId = storage.getCurrentUserId()
    const convos = storage.getConversations()

    let convo = convos.find(
      (c) =>
        (c.participant_one === currentUserId && c.participant_two === partnerId) ||
        (c.participant_one === partnerId && c.participant_two === currentUserId)
    )

    if (!convo) {
      convo = {
        id: `conv-${Date.now()}`,
        participant_one: currentUserId,
        participant_two: partnerId,
        last_message_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        last_message: 'Started new conversation'
      }
      convos.unshift(convo)
      storage.saveConversations(convos)
    }

    return convo
  }
}
