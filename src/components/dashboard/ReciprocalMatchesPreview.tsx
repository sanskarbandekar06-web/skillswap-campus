import React from 'react'
import { ReciprocalMatch } from '../../types/database.types'

interface ReciprocalMatchesPreviewProps {
  matches: ReciprocalMatch[]
  onProposeSwap: (match: ReciprocalMatch) => void
  onExploreMore: () => void
}

export const ReciprocalMatchesPreview: React.FC<ReciprocalMatchesPreviewProps> = ({
  matches,
  onProposeSwap,
  onExploreMore
}) => {
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm mb-8 border border-outline-variant/30">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant/20 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="font-label-sm text-xs text-secondary font-bold uppercase tracking-wider">
              Reciprocal Matching Engine v2.4
            </span>
          </div>
          <h2 className="font-headline-lg text-xl sm:text-2xl font-bold text-on-surface">
            Recommended Skill Swap Partners
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            These campus peers teach what you want to learn, and want to learn what you offer!
          </p>
        </div>

        <button
          type="button"
          onClick={onExploreMore}
          className="text-xs font-bold text-primary hover:underline flex items-center gap-1 self-start sm:self-auto"
        >
          <span>View all matches</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {matches.slice(0, 3).map((m) => (
          <div
            key={m.student.id}
            className="p-5 rounded-xl bg-surface-container-low/70 border border-outline-variant/30 flex flex-col justify-between hover:bg-surface-container-low transition-all group"
          >
            <div>
              {/* Partner Header */}
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-3">
                  <img
                    src={m.student.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                    alt={m.student.full_name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-container/20"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                      {m.student.full_name}
                    </h4>
                    <span className="text-[11px] text-outline">
                      {m.student.institution.split('(')[0]}
                    </span>
                  </div>
                </div>

                {/* Match score badge */}
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-extrabold flex items-center gap-1 shadow-xs">
                  <span className="material-symbols-outlined text-xs">auto_awesome</span>
                  <span>{m.match_score}%</span>
                </span>
              </div>

              {/* Match Reason explanation */}
              <div className="mb-4 bg-surface-container-lowest p-2.5 rounded-xl border border-outline-variant/20">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary block mb-0.5">
                  Why this match?
                </span>
                <p className="text-xs text-on-surface leading-tight font-medium">
                  {m.match_reasons[0] || 'Reciprocal barter match'}
                </p>
              </div>

              {/* Reciprocal Skills */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider w-14">
                    Teaches:
                  </span>
                  <div className="flex flex-wrap gap-1 flex-1">
                    {m.skills_offered.slice(0, 2).map((s) => (
                      <span
                        key={s.id}
                        className="px-2 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container text-[11px] font-semibold truncate"
                      >
                        {s.skill_name.split('&')[0]}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider w-14">
                    Wants:
                  </span>
                  <div className="flex flex-wrap gap-1 flex-1">
                    {m.skills_wanted.slice(0, 2).map((s) => (
                      <span
                        key={s.id}
                        className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold truncate"
                      >
                        {s.skill_name.split('&')[0]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onProposeSwap(m)}
              className="w-full py-2 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">swap_horiz</span>
              <span>Propose Reciprocal Swap</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
