import React, { useState, useEffect } from 'react'
import { StudentSkillCardData } from '../../services/skillsService'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { exchangeService } from '../../services/exchangeService'
import { skillsService } from '../../services/skillsService'
import { StudentSkill } from '../../types/database.types'

interface ProposeSwapModalProps {
  isOpen: boolean
  targetCard: StudentSkillCardData | null
  onClose: () => void
  onSuccess: () => void
}

export const ProposeSwapModal: React.FC<ProposeSwapModalProps> = ({
  isOpen,
  targetCard,
  onClose,
  onSuccess
}) => {
  const { user } = useAuth()
  const { showToast } = useNotification()

  const [myTeachSkills, setMyTeachSkills] = useState<StudentSkill[]>([])
  const [requestedSkill, setRequestedSkill] = useState('')
  const [offeredSkill, setOfferedSkill] = useState('')
  const [preferredFormat, setPreferredFormat] = useState('Campus In-Person')
  const [proposedDate, setProposedDate] = useState('Friday, Next Week')
  const [proposedTime, setProposedTime] = useState('4:00 PM - 5:00 PM')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (user) {
      const skills = skillsService.getSkillsByUserId(user.id).filter((s) => s.skill_type === 'teach')
      setMyTeachSkills(skills)
      if (skills.length > 0) {
        setOfferedSkill(skills[0].skill_name)
      } else {
        setOfferedSkill('React 19 & Next.js')
      }
    }
  }, [user])

  useEffect(() => {
    if (targetCard && targetCard.teachSkills.length > 0) {
      setRequestedSkill(targetCard.teachSkills[0].skill_name)
      setMessage(
        `Hi ${targetCard.student.full_name}! I'd love to learn ${targetCard.teachSkills[0].skill_name} from you in exchange for practical coaching in my offered skill.`
      )
    }
  }, [targetCard])

  if (!isOpen || !targetCard) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!requestedSkill) {
      showToast('Please select the skill you want to learn', 'error')
      return
    }
    if (!offeredSkill) {
      showToast('Please select what skill you can teach in return', 'error')
      return
    }

    setIsSubmitting(true)
    try {
      exchangeService.createProposal({
        recipientId: targetCard.student.id,
        requestedSkillName: requestedSkill,
        offeredSkillName: offeredSkill,
        preferredFormat,
        proposedDate,
        proposedTime,
        message
      })

      showToast(`Swap proposal sent to ${targetCard.student.full_name}! 🚀`, 'success')
      onSuccess()
      onClose()
    } catch (err: any) {
      showToast(err?.message || 'Failed to send proposal', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 p-6 sm:p-8 overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-outline hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 pb-4 mb-5 border-b border-outline-variant/20">
          <img
            src={targetCard.student.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
            alt={targetCard.student.full_name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-container/20"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-label-sm text-[10px] text-secondary tracking-wider uppercase font-bold">
                Reciprocal 1:1 Swap Proposal
              </span>
            </div>
            <h3 className="font-headline-lg text-lg font-bold text-on-surface">
              Propose Exchange with {targetCard.student.full_name}
            </h3>
            <p className="text-xs text-on-surface-variant">
              {targetCard.student.institution.split('(')[0]} • {targetCard.student.major}
            </p>
          </div>
        </div>

        {/* Reciprocal Dual Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Step 1: You Learn (from Peer) */}
          <div className="p-3.5 rounded-xl bg-primary-fixed/20 border border-primary-container/30">
            <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">school</span>
              1. Skill You Want to Learn (From {targetCard.student.full_name.split(' ')[0]})
            </label>
            <select
              value={requestedSkill}
              onChange={(e) => setRequestedSkill(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-primary-container/30 bg-surface-container-lowest text-xs font-semibold text-on-surface outline-none"
            >
              {targetCard.teachSkills.map((s) => (
                <option key={s.id} value={s.skill_name}>
                  {s.skill_name} ({s.proficiency}) — {s.category}
                </option>
              ))}
            </select>
          </div>

          {/* Step 2: You Teach (Reciprocal Barter) */}
          <div className="p-3.5 rounded-xl bg-secondary-container/20 border border-secondary/30">
            <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">bolt</span>
              2. Skill You Will Teach in Return (100% Reciprocal)
            </label>
            {myTeachSkills.length > 0 ? (
              <select
                value={offeredSkill}
                onChange={(e) => setOfferedSkill(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-secondary/30 bg-surface-container-lowest text-xs font-semibold text-on-surface outline-none"
              >
                {myTeachSkills.map((s) => (
                  <option key={s.id} value={s.skill_name}>
                    {s.skill_name} ({s.proficiency}) — {s.category}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={offeredSkill}
                onChange={(e) => setOfferedSkill(e.target.value)}
                placeholder="e.g. React 19 & Next.js"
                className="w-full h-10 px-3 rounded-lg border border-secondary/30 bg-surface-container-lowest text-xs font-semibold text-on-surface outline-none"
              />
            )}
          </div>

          {/* Step 3: Format & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Session Format</label>
              <select
                value={preferredFormat}
                onChange={(e) => setPreferredFormat(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-outline-variant text-xs bg-surface-container-lowest"
              >
                <option>Campus In-Person</option>
                <option>Google Meet / Remote</option>
                <option>Hybrid (In-Person & Remote)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Proposed Schedule</label>
              <input
                type="text"
                value={proposedDate}
                onChange={(e) => setProposedDate(e.target.value)}
                placeholder="e.g. Friday 4 PM"
                className="w-full h-10 px-3 rounded-xl border border-outline-variant text-xs bg-surface-container-lowest"
              />
            </div>
          </div>

          {/* Step 4: Message */}
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">Personalized Note</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-outline-variant text-xs bg-surface-container-lowest outline-none focus:border-primary-container"
              placeholder="Introduce yourself and specify what you'd like to focus on..."
            />
          </div>

          {/* Action CTAs */}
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
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all shadow-md flex items-center gap-1.5 disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-sm">send</span>
              <span>{isSubmitting ? 'Sending...' : 'Send Swap Request'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
