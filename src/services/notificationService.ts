import { storage } from './storageService'
import { Notification } from '../types/database.types'

export const notificationService = {
  getNotifications(userId: string): Notification[] {
    return storage.getNotifications().filter((n) => n.recipient_id === userId)
  },

  getUnreadCount(userId: string): number {
    return storage.getNotifications().filter((n) => n.recipient_id === userId && !n.is_read).length
  },

  markAsRead(notificationId: string): void {
    const all = storage.getNotifications()
    const item = all.find((n) => n.id === notificationId)
    if (item) {
      item.is_read = true
      storage.saveNotifications(all)
    }
  },

  markAllAsRead(userId: string): void {
    const all = storage.getNotifications()
    for (const n of all) {
      if (n.recipient_id === userId) {
        n.is_read = true
      }
    }
    storage.saveNotifications(all)
  }
}
