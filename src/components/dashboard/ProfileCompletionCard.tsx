import React from 'react'
import { Profile } from '../../types/database.types'

interface ProfileCompletionCardProps {
  user: Profile | null
  onComplete: () => void
}

export const ProfileCompletionCard: React.FC<ProfileCompletionCardProps> = ({ user, onComplete }) => {
  const percentage = user?.is_onboarded ? 85 : 40

  return (
    <div className="mb-8 bg-surface-container-low/70 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-outline-variant/30">
      <div className="flex items-center gap-4 flex-1">
        <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
          <span className="material-symbols-outlined text-xl">speed</span>
        </div>
        <div className="flex flex-col flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-title-lg text-sm sm:text-base text-on-surface font-semibold flex items-center gap-2">
              Profile {percentage}% complete
              <span className="font-body-sm text-xs text-on-surface-variant font-normal hidden sm:inline">
                — Add campus availability to boost reciprocal match visibility by 2.4x
              </span>
            </span>
            <span className="font-label-sm text-xs text-primary font-bold">{percentage}%</span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden flex">
            <div
              className="h-full bg-primary-container rounded-full transition-all duration-700"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="px-3.5 py-1.5 rounded-lg bg-surface-container-lowest text-primary font-semibold text-xs hover:bg-surface-container transition-all flex items-center gap-1.5 self-start md:self-auto shadow-sm flex-shrink-0 border border-outline-variant/30"
      >
        <span>Complete Availability</span>
        <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </button>
    </div>
  )
}
