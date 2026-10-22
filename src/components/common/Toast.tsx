import React from 'react'
import { useNotification } from '../../context/NotificationContext'

export const Toast: React.FC = () => {
  const { toast } = useNotification()

  if (!toast) return null

  const bgColors = {
    success: 'bg-secondary text-on-secondary border-secondary-container',
    info: 'bg-primary-container text-on-primary border-primary-fixed',
    error: 'bg-error text-on-error border-error-container'
  }

  const icons = {
    success: 'check_circle',
    info: 'info',
    error: 'error'
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-xl border animate-bounce-in transition-all">
      <div className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg shadow-sm ${bgColors[toast.type]}`}>
        <span className="material-symbols-outlined text-lg">{icons[toast.type]}</span>
        <span className="font-body-md text-sm font-semibold">{toast.message}</span>
      </div>
    </div>
  )
}
