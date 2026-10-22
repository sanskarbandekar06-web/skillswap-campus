import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { sessionService } from '../../services/sessionService'

interface ScheduleSessionModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export const ScheduleSessionModal: React.FC<ScheduleSessionModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { allProfiles, user } = useAuth()
  const { showToast } = useNotification()

  const peers = allProfiles.filter((p) => p.id !== user?.id)
  const [partnerId, setPartnerId] = useState(peers[0]?.id || '')
  const [title, setTitle] = useState('Reciprocal Barter: React Hooks ↔ Figma Design Systems')
  const [scheduledAt, setScheduledAt] = useState(
    new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 16)
  )
  const [format, setFormat] = useState<'Campus In-Person' | 'Google Meet' | 'Hybrid'>('Campus In-Person')
  const [locationOrUrl, setLocationOrUrl] = useState('DTU Central Library — Study Pod 4B')
  const [agenda, setAgenda] = useState('30m React state architecture • 30m Figma design tokens')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!partnerId) {
      showToast('Please select a student partner', 'error')
      return
    }

    try {
      sessionService.proposeNewSessionTime({
        partnerId,
        title,
        scheduledAt: new Date(scheduledAt).toISOString(),
        format,
        locationOrUrl,
        agenda
      })

      showToast('1:1 Learning session scheduled and calendar updated! 📅', 'success')
      onSuccess()
      onClose()
    } catch (err: any) {
      showToast(err?.message || 'Failed to schedule session', 'error')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 p-6 sm:p-8 overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-outline hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="flex items-center gap-3 pb-4 mb-5 border-b border-outline-variant/20">
          <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-xl">more_time</span>
          </div>
          <div>
            <h3 className="font-headline-lg text-lg font-bold text-on-surface">Propose New Session Time</h3>
            <span className="text-xs text-on-surface-variant font-medium">Book a 1-on-1 reciprocal learning swap</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">Exchange Partner</label>
            <select
              value={partnerId}
              onChange={(e) => setPartnerId(e.target.value)}
              className="w-full h-11 px-3 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs outline-none"
            >
              {peers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.full_name} ({p.institution.split('(')[0].trim()})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">Session Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-11 px-3.5 bg-surface-container-lowest rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Date & Time</label>
              <input
                type="datetime-local"
                required
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full h-11 px-3 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Meeting Format</label>
              <select
                value={format}
                onChange={(e) => {
                  const val = e.target.value as any
                  setFormat(val)
                  if (val === 'Google Meet') {
                    setLocationOrUrl('https://meet.google.com/dtu-swap-meet')
                  } else {
                    setLocationOrUrl('Campus Tech Library')
                  }
                }}
                className="w-full h-11 px-3 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs outline-none"
              >
                <option value="Campus In-Person">Campus In-Person</option>
                <option value="Google Meet">Google Meet / Online</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">
              Location / Video Meeting Link
            </label>
            <input
              type="text"
              value={locationOrUrl}
              onChange={(e) => setLocationOrUrl(e.target.value)}
              placeholder="e.g. DTU Central Library Study Room 4 or Google Meet link"
              className="w-full h-11 px-3.5 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">Shared Agenda</label>
            <textarea
              rows={2}
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              placeholder="30 min you teach, 30 min partner teaches..."
              className="w-full p-2.5 rounded-xl border border-outline-variant text-xs outline-none focus:border-primary-container"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all shadow-md flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">schedule_send</span>
              <span>Schedule Session</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
