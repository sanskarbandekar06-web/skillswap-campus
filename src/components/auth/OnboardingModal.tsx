import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { skillsService } from '../../services/skillsService'

interface OnboardingModalProps {
  isOpen: boolean
  onClose: () => void
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const { user, completeOnboarding } = useAuth()
  const { showToast } = useNotification()

  const [step, setStep] = useState<1 | 2 | 3>(1)

  // Step 1: Academics & Profile
  const [fullName, setFullName] = useState(user?.full_name || '')
  const [institution, setInstitution] = useState(user?.institution || 'Delhi Technological University (DTU)')
  const [campusHub, setCampusHub] = useState(user?.campus_hub || 'North Campus')
  const [major, setMajor] = useState(user?.major || 'B.Tech Computer Science')
  const [academicYear, setAcademicYear] = useState(user?.academic_year || 'Year 3')
  const [bio, setBio] = useState(user?.bio || '')

  // Step 2: Skills to Teach & Learn
  const [teachSkillName, setTeachSkillName] = useState('React 19 & Next.js')
  const [teachCategory, setTeachCategory] = useState('Programming & Dev')
  const [teachProficiency, setTeachProficiency] = useState<'Beginner Friendly' | 'Intermediate' | 'Advanced' | 'Portfolio Ready'>('Advanced')

  const [learnSkillName, setLearnSkillName] = useState('UI/UX Design Systems')
  const [learnCategory, setLearnCategory] = useState('UI/UX Design')
  const [learnProficiency, setLearnProficiency] = useState<'Beginner Friendly' | 'Intermediate' | 'Advanced' | 'Portfolio Ready'>('Intermediate')

  // Step 3: Format & Availability
  const [preferredFormat, setPreferredFormat] = useState<'Campus In-Person' | 'Google Meet / Remote' | 'Hybrid (In-Person & Remote)'>('Hybrid (In-Person & Remote)')
  const [availability, setAvailability] = useState('Weekday Evenings & Weekends')

  if (!isOpen) return null

  const handleFinish = async () => {
    try {
      // 1. Update Profile
      await completeOnboarding({
        full_name: fullName,
        institution,
        campus_hub: campusHub,
        major,
        academic_year: academicYear,
        bio,
        preferred_format: preferredFormat,
        availability,
        is_onboarded: true
      })

      // 2. Add Teach Skill
      if (user && teachSkillName.trim()) {
        skillsService.createSkill({
          user_id: user.id,
          skill_name: teachSkillName,
          category: teachCategory,
          skill_type: 'teach',
          proficiency: teachProficiency,
          description: `Teaching ${teachSkillName} at ${teachProficiency} level`,
          is_active: true
        })
      }

      // 3. Add Learn Skill
      if (user && learnSkillName.trim()) {
        skillsService.createSkill({
          user_id: user.id,
          skill_name: learnSkillName,
          category: learnCategory,
          skill_type: 'learn',
          proficiency: learnProficiency,
          description: `Looking to learn ${learnSkillName}`,
          is_active: true
        })
      }

      showToast('Onboarding complete! Your student profile is active.', 'success')
      onClose()
    } catch (err: any) {
      showToast(err?.message || 'Failed to complete onboarding', 'error')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 p-6 sm:p-8 overflow-hidden">
        {/* Progress Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-outline-variant/20">
          <div>
            <span className="font-label-sm text-[10px] text-primary-container tracking-wider uppercase font-bold">
              Campus Onboarding • Step {step} of 3
            </span>
            <h3 className="font-headline-lg text-xl font-bold text-on-surface">
              {step === 1 && 'Personal & Campus Details'}
              {step === 2 && 'Declare Your Skill Exchange'}
              {step === 3 && 'Format & Availability'}
            </h3>
          </div>
          <div className="flex gap-1.5">
            <span className={`w-8 h-2 rounded-full transition-all ${step >= 1 ? 'bg-primary-container' : 'bg-surface-container'}`} />
            <span className={`w-8 h-2 rounded-full transition-all ${step >= 2 ? 'bg-primary-container' : 'bg-surface-container'}`} />
            <span className={`w-8 h-2 rounded-full transition-all ${step >= 3 ? 'bg-primary-container' : 'bg-surface-container'}`} />
          </div>
        </div>

        {/* Step 1: Personal & Campus Details */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
                placeholder="Aditi Rao"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">University / College</label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
                  placeholder="Delhi Technological University (DTU)"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">Campus Hub</label>
                <input
                  type="text"
                  value={campusHub}
                  onChange={(e) => setCampusHub(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
                  placeholder="North Campus / Main Block"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">Department / Major</label>
                <input
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
                  placeholder="B.Tech Computer Science"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">Academic Year</label>
                <select
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
                >
                  <option>Year 1</option>
                  <option>Year 2</option>
                  <option>Year 3</option>
                  <option>Year 4</option>
                  <option>Postgraduate / Masters</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Short Bio</label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell peers what you love building and learning..."
                className="w-full p-2.5 rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
              />
            </div>
          </div>
        )}

        {/* Step 2: Reciprocal Skills Barter */}
        {step === 2 && (
          <div className="space-y-5">
            {/* Can Teach */}
            <div className="p-4 rounded-xl bg-secondary-container/20 border border-secondary/30">
              <span className="font-label-sm text-[11px] text-secondary font-bold uppercase tracking-wider block mb-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">bolt</span> Skill You Can Teach (Offer)
              </span>
              <div className="space-y-3">
                <input
                  type="text"
                  value={teachSkillName}
                  onChange={(e) => setTeachSkillName(e.target.value)}
                  placeholder="e.g. React 19, Python, Blender 3D..."
                  className="w-full h-10 px-3 rounded-lg border border-secondary/40 bg-surface-container-lowest text-sm outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={teachCategory}
                    onChange={(e) => setTeachCategory(e.target.value)}
                    className="h-9 px-2 rounded-lg border border-secondary/30 bg-surface-container-lowest text-xs"
                  >
                    <option>Programming & Dev</option>
                    <option>UI/UX Design</option>
                    <option>Data Science & AI</option>
                    <option>Video & Motion</option>
                    <option>Languages</option>
                    <option>Business & Public Speaking</option>
                  </select>
                  <select
                    value={teachProficiency}
                    onChange={(e) => setTeachProficiency(e.target.value as any)}
                    className="h-9 px-2 rounded-lg border border-secondary/30 bg-surface-container-lowest text-xs"
                  >
                    <option>Beginner Friendly</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Portfolio Ready</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Wants to Learn */}
            <div className="p-4 rounded-xl bg-primary-fixed/20 border border-primary-container/30">
              <span className="font-label-sm text-[11px] text-primary font-bold uppercase tracking-wider block mb-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">school</span> Skill You Want to Learn (Goal)
              </span>
              <div className="space-y-3">
                <input
                  type="text"
                  value={learnSkillName}
                  onChange={(e) => setLearnSkillName(e.target.value)}
                  placeholder="e.g. UI/UX Design, Figma, Mandarin..."
                  className="w-full h-10 px-3 rounded-lg border border-primary-container/40 bg-surface-container-lowest text-sm outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={learnCategory}
                    onChange={(e) => setLearnCategory(e.target.value)}
                    className="h-9 px-2 rounded-lg border border-primary-container/30 bg-surface-container-lowest text-xs"
                  >
                    <option>UI/UX Design</option>
                    <option>Programming & Dev</option>
                    <option>Data Science & AI</option>
                    <option>Video & Motion</option>
                    <option>Languages</option>
                    <option>Business & Public Speaking</option>
                  </select>
                  <select
                    value={learnProficiency}
                    onChange={(e) => setLearnProficiency(e.target.value as any)}
                    className="h-9 px-2 rounded-lg border border-primary-container/30 bg-surface-container-lowest text-xs"
                  >
                    <option>Beginner Friendly</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Format & Availability */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-2">Preferred Learning Format</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'Campus In-Person', icon: 'location_city', label: 'Campus In-Person' },
                  { id: 'Google Meet / Remote', icon: 'videocam', label: 'Remote / Online' },
                  { id: 'Hybrid (In-Person & Remote)', icon: 'sync_alt', label: 'Hybrid' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreferredFormat(item.id as any)}
                    className={`p-3 rounded-xl border flex flex-col items-center text-center gap-1.5 transition-all ${
                      preferredFormat === item.id
                        ? 'border-primary-container bg-primary-fixed/30 text-on-surface font-semibold shadow-sm'
                        : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xl text-primary">{item.icon}</span>
                    <span className="text-xs">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1.5">Weekly Availability</label>
              <input
                type="text"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                placeholder="e.g. Weekday Evenings after 5 PM & Weekend afternoons"
                className="w-full h-10 px-3 rounded-xl border border-outline-variant text-sm focus:border-primary-container outline-none"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-2xl">verified</span>
              <p className="text-xs text-on-surface-variant">
                Your campus profile will be verified for 100% free reciprocal student matching with zero currency or platform fees.
              </p>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-outline-variant/20">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as any)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) as any)}
              className="px-6 py-2.5 rounded-xl bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>Continue</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-secondary text-on-secondary text-xs font-semibold hover:bg-on-secondary-fixed-variant transition-all flex items-center gap-1.5 shadow-md"
            >
              <span className="material-symbols-outlined text-sm">check</span>
              <span>Complete & Enter Dashboard</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
