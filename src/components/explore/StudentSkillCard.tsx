import React from 'react'
import { StudentSkillCardData } from '../../services/skillsService'

interface StudentSkillCardProps {
  card: StudentSkillCardData
  onProposeSwap: (card: StudentSkillCardData) => void
  onToggleSave: (studentId: string) => void
  onViewProfile: (studentId: string) => void
}

export const StudentSkillCard: React.FC<StudentSkillCardProps> = ({
  card,
  onProposeSwap,
  onToggleSave,
  onViewProfile
}) => {
  const { student, teachSkills, learnSkills, isSaved } = card

  return (
    <article className="relative bg-surface-container-lowest rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between border border-outline-variant/30 group">
      {/* Top ambient glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform"></div>

      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => onViewProfile(student.id)}
          >
            <div className="relative">
              <img
                src={student.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                alt={student.full_name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-container/20"
              />
              {student.is_verified && (
                <span className="absolute -bottom-1 -right-1 bg-secondary text-on-secondary rounded-full p-0.5 shadow-sm">
                  <span className="material-symbols-outlined text-[11px] block">verified</span>
                </span>
              )}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <h3 className="font-title-lg text-base font-bold text-on-surface hover:text-primary transition-colors">
                  {student.full_name}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant">
                  {student.academic_year || 'Year 3'}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant line-clamp-1">
                {student.institution.split('(')[0].trim()} • {student.major}
              </p>
            </div>
          </div>

          {/* Bookmark / Save */}
          <button
            type="button"
            onClick={() => onToggleSave(student.id)}
            className={`p-2 rounded-xl transition-all ${
              isSaved
                ? 'bg-primary-container text-on-primary'
                : 'text-outline hover:bg-surface-container hover:text-on-surface'
            }`}
            title={isSaved ? 'Saved to matches' : 'Save match'}
          >
            <span className="material-symbols-outlined text-lg">
              {isSaved ? 'bookmark_added' : 'bookmark_add'}
            </span>
          </button>
        </div>

        {/* Bio preview */}
        {student.bio && (
          <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2 mb-4 bg-surface-container-low/50 p-2.5 rounded-xl">
            "{student.bio}"
          </p>
        )}

        {/* Reciprocal Skills Grid */}
        <div className="space-y-3.5 mb-5">
          {/* Can Teach */}
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                Can Teach
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {teachSkills.length > 0 ? (
                teachSkills.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-semibold"
                  >
                    <span className="material-symbols-outlined text-[13px]">bolt</span>
                    <span>{s.skill_name}</span>
                    <span className="text-[9px] text-secondary/70 font-normal">({s.proficiency.split(' ')[0]})</span>
                  </span>
                ))
              ) : (
                <span className="text-xs text-outline italic">No skills listed yet</span>
              )}
            </div>
          </div>

          {/* Wants to Learn */}
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                Wants to Learn
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {learnSkills.length > 0 ? (
                learnSkills.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold"
                  >
                    <span className="material-symbols-outlined text-[13px]">school</span>
                    <span>{s.skill_name}</span>
                  </span>
                ))
              ) : (
                <span className="text-xs text-outline italic">Flexible learning goals</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Rating & Propose Button */}
      <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
            star
          </span>
          <span className="text-xs font-bold text-on-surface">
            {student.rating_avg.toFixed(2)}
          </span>
          <span className="text-[11px] text-outline">
            ({student.swaps_completed} swaps)
          </span>
        </div>

        <button
          type="button"
          onClick={() => onProposeSwap(card)}
          className="px-4 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all flex items-center gap-1.5 shadow-sm hover:shadow"
        >
          <span className="material-symbols-outlined text-sm">sync_alt</span>
          <span>Propose Swap</span>
        </button>
      </div>
    </article>
  )
}
