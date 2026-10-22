import React, { createContext, useContext, useState, useEffect } from 'react'
import { Notification } from '../types/database.types'
import { notificationService } from '../services/notificationService'
import { useAuth } from './AuthContext'

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  refreshNotifications: () => void
  toast: { message: string; type: 'success' | 'info' | 'error' } | null
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null)

  const refreshNotifications = () => {
    if (user) {
      const list = notificationService.getNotifications(user.id)
      setNotifications(list)
    } else {
      setNotifications([])
    }
  }

  useEffect(() => {
    refreshNotifications()
  }, [user])

  const markAsRead = (id: string) => {
    notificationService.markAsRead(id)
    refreshNotifications()
  }

  const markAllAsRead = () => {
    if (user) {
      notificationService.markAllAsRead(user.id)
      refreshNotifications()
    }
  }

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type })
    setTimeout(() => {
      setToast(null)
    }, 4000)
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        refreshNotifications,
        toast,
        showToast
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}
