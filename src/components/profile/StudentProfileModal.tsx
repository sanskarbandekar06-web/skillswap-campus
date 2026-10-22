import React from 'react'
import { storage } from '../../services/storageService'
import { reviewService } from '../../services/reviewService'
import { portfolioService } from '../../services/portfolioService'
import { skillsService } from '../../services/skillsService'

interface StudentProfileModalProps {
  isOpen: boolean
  studentId: string | null
  onClose: () => void
  onProposeSwap: () => void
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  isOpen,
  studentId,
  onClose,
  onProposeSwap
}) => {
  if (!isOpen || !studentId) return null

  const profiles = storage.getProfiles()
  const student = profiles.find((p) => p.id === studentId)
  if (!student) return null

  const skills = skillsService.getSkillsByUserId(student.id)
  const teachSkills = skills.filter((s) => s.skill_type === 'teach')
  const learnSkills = skills.filter((s) => s.skill_type === 'learn')
  const reviews = reviewService.getReviewsForStudent(student.id)
  const portfolio = portfolioService.getStudentPortfolio(student.id)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-outline hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 border-b border-outline-variant/20 mb-6 text-center sm:text-left">
          <div className="relative">
            <img
              src={student.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'}
              alt={student.full_name}
              className="w-20 h-20 rounded-full object-cover ring-4 ring-primary-container/20 shadow-md"
            />
            {student.is_verified && (
              <span className="absolute bottom-0 right-0 bg-secondary text-on-secondary rounded-full p-1 shadow-md">
                <span className="material-symbols-outlined text-sm block">verified</span>
              </span>
            )}
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
              <h2 className="font-headline-lg text-2xl font-bold text-on-surface">{student.full_name}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                {student.academic_year || 'Year 3'}
              </span>
            </div>
            <p className="text-sm text-on-surface-variant font-medium">
              {student.institution} • {student.major}
            </p>
            <p className="text-xs text-outline mt-0.5">{student.campus_hub || 'Main Campus Hub'}</p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 pt-2 border-t border-outline-variant/10">
              <span className="flex items-center gap-1 text-xs font-bold text-on-surface">
                <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                {student.rating_avg.toFixed(2)} rating ({reviews.length} reviews)
              </span>
              <span className="text-xs text-outline">•</span>
              <span className="text-xs font-semibold text-secondary flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">sync_alt</span>
                {student.swaps_completed} exchanges completed
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        {student.bio && (
          <div className="mb-6">
            <span className="font-label-sm text-xs font-bold text-on-surface-variant uppercase tracking-wider block mb-1.5">
              About
            </span>
            <p className="text-sm text-on-surface-variant leading-relaxed bg-surface-container-low/60 p-3.5 rounded-xl">
              {student.bio}
            </p>
          </div>
        )}

        {/* Skills Offered & Wanted */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          <div className="p-4 rounded-xl bg-secondary-container/20 border border-secondary/30">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2 flex items-center gap-1">
              <span className="material-symbols-outlined text-base">bolt</span>
              Skills Offered ({teachSkills.length})
            </span>
            <div className="space-y-2">
              {teachSkills.map((s) => (
                <div key={s.id} className="p-2 bg-surface-container-lowest rounded-lg border border-secondary/20">
                  <span className="text-xs font-bold text-on-surface block">{s.skill_name}</span>
                  <span className="text-[10px] text-secondary font-semibold">{s.proficiency} • {s.category}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-primary-fixed/20 border border-primary-container/30">
            <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-2 flex items-center gap-1">
              <span className="material-symbols-outlined text-base">school</span>
              Skills Wanted ({learnSkills.length})
            </span>
            <div className="space-y-2">
              {learnSkills.map((s) => (
                <div key={s.id} className="p-2 bg-surface-container-lowest rounded-lg border border-primary-container/20">
                  <span className="text-xs font-bold text-on-surface block">{s.skill_name}</span>
                  <span className="text-[10px] text-primary font-semibold">{s.proficiency} • {s.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Showcase */}
        {portfolio.length > 0 && (
          <div className="mb-6">
            <span className="font-label-sm text-xs font-bold text-on-surface-variant uppercase tracking-wider block mb-2">
              Portfolio & Projects
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {portfolio.map((item: any) => (
                <div key={item.id} className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/30">
                  <h4 className="text-xs font-bold text-on-surface">{item.title}</h4>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 line-clamp-2">{item.description}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] text-primary font-semibold hover:underline mt-1 block"
                    >
                      View project ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews */}
        <div className="mb-6">
          <span className="font-label-sm text-xs font-bold text-on-surface-variant uppercase tracking-wider block mb-2">
            Peer Reviews ({reviews.length})
          </span>
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r.id} className="p-3.5 bg-surface-container-low/70 rounded-xl border border-outline-variant/30">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-on-surface">{r.reviewer?.full_name || 'Campus Peer'}</span>
                    <div className="flex items-center text-amber-500">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-outline">
                    {new Date(r.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant italic">"{r.comment}"</p>
                {r.tags && r.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {r.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-surface-container text-[10px] font-semibold text-outline rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Propose Swap CTA */}
        <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose()
              onProposeSwap()
            }}
            className="px-6 py-2.5 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all shadow-md flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">sync_alt</span>
            <span>Propose Reciprocal Swap</span>
          </button>
        </div>
      </div>
    </div>
  )
}
