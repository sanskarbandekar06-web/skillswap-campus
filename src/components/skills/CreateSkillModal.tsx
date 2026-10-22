import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { skillsService } from '../../services/skillsService'

interface CreateSkillModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export const CreateSkillModal: React.FC<CreateSkillModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { user } = useAuth()
  const { showToast } = useNotification()

  const [skillName, setSkillName] = useState('')
  const [skillType, setSkillType] = useState<'teach' | 'learn'>('teach')
  const [category, setCategory] = useState('Programming & Dev')
  const [proficiency, setProficiency] = useState<'Beginner Friendly' | 'Intermediate' | 'Advanced' | 'Portfolio Ready'>('Advanced')
  const [description, setDescription] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    if (!skillName.trim()) {
      showToast('Please enter a skill name', 'error')
      return
    }

    try {
      skillsService.createSkill({
        user_id: user.id,
        skill_name: skillName.trim(),
        category,
        skill_type: skillType,
        proficiency,
        description,
        is_active: true
      })

      showToast(`Skill "${skillName}" listed successfully! 🎓`, 'success')
      onSuccess()
      onClose()
    } catch (err: any) {
      showToast(err?.message || 'Failed to list skill', 'error')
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
          <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
            <span className="material-symbols-outlined text-xl">add_box</span>
          </div>
          <div>
            <h3 className="font-headline-lg text-lg font-bold text-on-surface">List a Campus Skill</h3>
            <span className="text-xs text-on-surface-variant font-medium">Add to your teaching or learning profile</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Skill Type Radio */}
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">Listing Intent</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSkillType('teach')}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                  skillType === 'teach'
                    ? 'border-secondary bg-secondary-container/30 text-secondary'
                    : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-base">bolt</span>
                <span>Skill I Can Teach</span>
              </button>
              <button
                type="button"
                onClick={() => setSkillType('learn')}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                  skillType === 'learn'
                    ? 'border-primary-container bg-primary-fixed/30 text-primary'
                    : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-base">school</span>
                <span>Skill I Want to Learn</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">Skill Title</label>
            <input
              type="text"
              required
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              placeholder="e.g. Next.js App Router, Figma Tokens, Mandarin..."
              className="w-full h-11 px-3.5 bg-surface-container-lowest rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-11 px-3 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs outline-none"
              >
                <option>Programming & Dev</option>
                <option>UI/UX Design</option>
                <option>Data Science & AI</option>
                <option>Video & Motion</option>
                <option>Languages</option>
                <option>Academics & Tutoring</option>
                <option>Business & Public Speaking</option>
                <option>Music & Audio</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Proficiency Level</label>
              <select
                value={proficiency}
                onChange={(e) => setProficiency(e.target.value as any)}
                className="w-full h-11 px-3 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs outline-none"
              >
                <option>Beginner Friendly</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>Portfolio Ready</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">What can you cover in a session?</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your practical experience, preferred topics, or specific questions..."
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
              className="px-6 py-2.5 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:bg-on-secondary-fixed-variant transition-all shadow-md flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              <span>Publish Listing</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
