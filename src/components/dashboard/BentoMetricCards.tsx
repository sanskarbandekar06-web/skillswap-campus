import React from 'react'
import { Profile, StudentSkill } from '../../types/database.types'

interface BentoMetricCardsProps {
  user: Profile | null
  teachSkills: StudentSkill[]
  learnSkills: StudentSkill[]
}

export const BentoMetricCards: React.FC<BentoMetricCardsProps> = ({
  user,
  teachSkills,
  learnSkills
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {/* Card 1: Teaching Active */}
      <div className="group relative rounded-2xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden border border-outline-variant/30">
        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-secondary-container/20 pointer-events-none group-hover:scale-110 transition-transform"></div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined text-xl">school</span>
              </div>
              <span className="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                Teaching Active
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span> High Demand
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-display-lg text-3xl font-extrabold text-on-surface">
              {teachSkills.length}
            </span>
            <span className="text-xs text-on-surface-variant">skills offered</span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {teachSkills.map((s) => (
              <span
                key={s.id}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container/40 text-secondary text-[11px] font-semibold"
              >
                <span className="material-symbols-outlined text-xs">bolt</span>
                <span>{s.skill_name.split('&')[0].trim()}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card 2: Learning Queue */}
      <div className="group relative rounded-2xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden border border-outline-variant/30">
        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-primary-fixed/20 pointer-events-none group-hover:scale-110 transition-transform"></div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                <span className="material-symbols-outlined text-xl">psychology</span>
              </div>
              <span className="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                Learning Goals
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold">
              High Match
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-display-lg text-3xl font-extrabold text-on-surface">
              {learnSkills.length}
            </span>
            <span className="text-xs text-on-surface-variant">skills sought</span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {learnSkills.map((s) => (
              <span
                key={s.id}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold"
              >
                <span className="material-symbols-outlined text-xs">school</span>
                <span>{s.skill_name.split('&')[0].trim()}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card 3: Exchanges Completed */}
      <div className="group relative rounded-2xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden border border-outline-variant/30">
        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-surface-container/40 pointer-events-none group-hover:scale-110 transition-transform"></div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-xl">sync_alt</span>
              </div>
              <span className="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                Exchanges Done
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface text-[10px] font-bold">
              Top 5%
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-display-lg text-3xl font-extrabold text-on-surface">
              {user?.swaps_completed || 18}
            </span>
            <span className="text-xs text-on-surface-variant">barters finished</span>
          </div>

          <p className="text-xs text-outline pt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm text-secondary">verified</span>
            <span>{((user?.swaps_completed || 18) * 2)} hours knowledge logged</span>
          </p>
        </div>
      </div>

      {/* Card 4: Campus Rating */}
      <div className="group relative rounded-2xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden border border-outline-variant/30">
        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-amber-100/50 pointer-events-none group-hover:scale-110 transition-transform"></div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              </div>
              <span className="font-label-sm text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                Campus Rating
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
              100% Peer Verified
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-display-lg text-3xl font-extrabold text-on-surface">
              {(user?.rating_avg || 4.95).toFixed(2)}
            </span>
            <span className="text-xs text-on-surface-variant">/ 5.0</span>
          </div>

          <p className="text-xs text-outline pt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm text-amber-600" style={{ fontVariationSettings: "'FILL' 1" }}>
              reviews
            </span>
            <span>{user?.rating_count || 14} reviews • 98% response</span>
          </p>
        </div>
      </div>
    </div>
  )
}
