import React from 'react'
import { Profile } from '../../types/database.types'

interface WelcomeBannerProps {
  user: Profile | null
  pendingRequestsCount: number
  onOfferSkill: () => void
  onFindPartner: () => void
  onViewRequests: () => void
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  user,
  pendingRequestsCount,
  onOfferSkill,
  onFindPartner,
  onViewRequests
}) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-surface-container-lowest p-6 sm:p-8 shadow-sm mb-8 border border-outline-variant/30">
      {/* Background Ambient Glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/20 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 right-1/3 w-80 h-80 rounded-full bg-secondary-fixed/20 blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-2">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          {/* Status Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-xs uppercase tracking-wider font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Verified {user?.institution ? user.institution.split('(')[1]?.replace(')', '') || 'Campus' : 'Campus'} Member
            </span>
            <span className="text-outline font-label-sm text-xs">•</span>
            <span className="font-label-sm text-xs text-on-surface-variant font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-secondary">verified</span>
              {user?.term || 'Academic Term 6'}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display-lg text-2xl sm:text-3xl md:text-4xl text-on-surface tracking-tight leading-tight font-extrabold">
            Hey, {user?.full_name ? user.full_name.split(' ')[0] : 'Student'}!{' '}
            <span className="text-primary font-display-lg">Ready to swap skills today?</span>
          </h1>

          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant flex items-center gap-1.5">
            <span className="material-symbols-outlined text-base text-outline">location_city</span>
            <span>
              {user?.institution || 'Delhi Technological University'} • {user?.major || 'Computer Science'} • {user?.campus_hub || 'Central Campus'}
            </span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOfferSkill}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-container text-on-primary font-semibold text-sm hover:bg-primary transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-lg">add_circle</span>
            <span>Offer a New Skill</span>
          </button>
          <button
            type="button"
            onClick={onFindPartner}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-semibold text-sm hover:bg-surface-container transition-all"
          >
            <span className="material-symbols-outlined text-lg text-secondary">manage_search</span>
            <span>Find a Skill Partner</span>
          </button>
          <button
            type="button"
            onClick={onViewRequests}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container text-on-surface font-semibold text-sm hover:bg-surface-container-high transition-all"
          >
            <span className="material-symbols-outlined text-lg text-tertiary">inbox</span>
            <span>Pending Requests</span>
            {pendingRequestsCount > 0 && (
              <span className="flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-error text-on-error text-xs font-bold">
                {pendingRequestsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
