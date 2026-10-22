import React, { useState } from 'react'
import { Sidebar } from '../components/common/Sidebar'
import { Header } from '../components/common/Header'
import { MembershipModal } from '../components/membership/MembershipModal'
import { CreateSkillModal } from '../components/skills/CreateSkillModal'
import { useAuth } from '../context/AuthContext'
import { useNotification } from '../context/NotificationContext'
import { storage } from '../services/storageService'

interface SettingsPageProps {
  onNavigate: (path: string) => void
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onNavigate }) => {
  const { user, updateProfile, refreshProfile } = useAuth()
  const { showToast } = useNotification()

  const [fullName, setFullName] = useState(user?.full_name || '')
  const [institution, setInstitution] = useState(user?.institution || '')
  const [major, setMajor] = useState(user?.major || '')
  const [bio, setBio] = useState(user?.bio || '')
  const [preferredFormat, setPreferredFormat] = useState(user?.preferred_format || 'Campus In-Person')
  const [availability, setAvailability] = useState(user?.availability || '')
  const [isMembershipOpen, setIsMembershipOpen] = useState(false)
  const [isListSkillOpen, setIsListSkillOpen] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await updateProfile({
        full_name: fullName,
        institution,
        major,
        bio,
        preferred_format: preferredFormat as any,
        availability
      })
      showToast('Profile and preferences updated successfully! ✨', 'success')
      refreshProfile()
    } catch (err: any) {
      showToast(err?.message || 'Failed to update settings', 'error')
    }
  }

  const handleResetData = () => {
    if (window.confirm('Reset local campus demo state back to default seed records?')) {
      storage.resetToDefault()
      refreshProfile()
      showToast('Reset completed! Fresh campus demo data loaded.', 'info')
    }
  }

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen">
      <Sidebar
        currentPath="settings"
        onNavigate={onNavigate}
        onOpenListSkill={() => setIsListSkillOpen(true)}
      />

      <div className="pl-64">
        <Header
          onOpenListSkill={() => setIsListSkillOpen(true)}
          onNavigate={onNavigate}
        />

        <main className="relative pt-20 w-full min-h-screen bg-surface px-8 py-6">
          <div className="max-w-4xl mx-auto flex flex-col w-full">
            <div className="pb-6 border-b border-outline-variant/20 mb-8">
              <h1 className="font-headline-lg text-3xl font-extrabold text-on-surface tracking-tight">
                Account & Campus Preferences
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Configure your verified student profile, availability, and barter options.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              {/* Profile Card */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30">
                <h2 className="text-base font-bold text-on-surface mb-4">Student Profile</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-outline-variant text-xs outline-none focus:border-primary-container"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">Campus Hub</label>
                    <input
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-outline-variant text-xs outline-none focus:border-primary-container"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">Major / Degree</label>
                    <input
                      type="text"
                      value={major}
                      onChange={(e) => setMajor(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-outline-variant text-xs outline-none focus:border-primary-container"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">Weekly Availability</label>
                    <input
                      type="text"
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      placeholder="e.g. Weekday Evenings & Weekends"
                      className="w-full h-10 px-3 rounded-xl border border-outline-variant text-xs outline-none focus:border-primary-container"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-semibold text-on-surface mb-1">Preferred Format</label>
                  <select
                    value={preferredFormat}
                    onChange={(e) => setPreferredFormat(e.target.value as any)}
                    className="w-full h-10 px-3 rounded-xl border border-outline-variant text-xs outline-none"
                  >
                    <option value="Campus In-Person">Campus In-Person</option>
                    <option value="Google Meet / Remote">Google Meet / Remote</option>
                    <option value="Hybrid (In-Person & Remote)">Hybrid (In-Person & Remote)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">Biography</label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-outline-variant text-xs outline-none focus:border-primary-container"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all shadow-sm"
                  >
                    Save Changes
                  </button>
                </div>
              </div>

              {/* Membership & Free Tier Info */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-on-surface">Campus Membership Tier</h3>
                  <p className="text-xs text-outline mt-0.5">
                    Currently enrolled on the 100% Free Campus Student Barter Tier.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMembershipOpen(true)}
                  className="px-4 py-2 rounded-xl border border-outline-variant hover:bg-surface-container text-xs font-bold text-primary"
                >
                  View Tier Details
                </button>
              </div>

              {/* Reset Data */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-error/20 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-error">Demo State Reset</h3>
                  <p className="text-xs text-outline mt-0.5">
                    Reset local campus test data back to the default Stitch personas (Aditi, Rohan, Priya, Kabir, Ananya).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetData}
                  className="px-4 py-2 rounded-xl border border-error/40 text-error hover:bg-error-container/40 text-xs font-bold"
                >
                  Reset Demo State
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>

      <MembershipModal
        isOpen={isMembershipOpen}
        onClose={() => setIsMembershipOpen(false)}
      />

      <CreateSkillModal
        isOpen={isListSkillOpen}
        onClose={() => setIsListSkillOpen(false)}
        onSuccess={() => refreshProfile()}
      />
    </div>
  )
}
