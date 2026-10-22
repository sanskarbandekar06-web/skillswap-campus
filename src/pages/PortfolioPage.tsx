import React, { useState } from 'react'
import { Sidebar } from '../components/common/Sidebar'
import { Header } from '../components/common/Header'
import { CreateSkillModal } from '../components/skills/CreateSkillModal'
import { useAuth } from '../context/AuthContext'
import { portfolioService } from '../services/portfolioService'
import { reviewService } from '../services/reviewService'

interface PortfolioPageProps {
  onNavigate: (path: string) => void
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const { user, refreshProfile } = useAuth()
  const [isListSkillOpen, setIsListSkillOpen] = useState(false)

  const portfolioItems = user ? portfolioService.getStudentPortfolio(user.id) : []
  const reviews = user ? reviewService.getReviewsForStudent(user.id) : []

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen">
      <Sidebar
        currentPath="portfolio"
        onNavigate={onNavigate}
        onOpenListSkill={() => setIsListSkillOpen(true)}
      />

      <div className="pl-64">
        <Header
          onOpenListSkill={() => setIsListSkillOpen(true)}
          onNavigate={onNavigate}
        />

        <main className="relative pt-20 w-full min-h-screen bg-surface px-8 py-6">
          <div className="max-w-7xl mx-auto flex flex-col w-full">
            {/* Header */}
            <div className="pb-6 border-b border-outline-variant/20 mb-8">
              <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1">
                Verified Campus Portfolio
              </span>
              <h1 className="font-headline-lg text-3xl font-extrabold text-on-surface tracking-tight">
                Peer Credentials & Swap Records
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Authentic verification of practical knowledge exchanges, completed hours, and student endorsements.
              </p>
            </div>

            {/* Verification Stats Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-2xl">verified</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-on-surface block">
                    {user?.swaps_completed || 18}
                  </span>
                  <span className="text-xs text-outline font-semibold">Completed Peer Barters</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">timelapse</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-on-surface block">
                    {(user?.swaps_completed || 18) * 2} hrs
                  </span>
                  <span className="text-xs text-outline font-semibold">Peer Tutoring Traded</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-on-surface block">
                    {(user?.rating_avg || 4.95).toFixed(2)} / 5.0
                  </span>
                  <span className="text-xs text-outline font-semibold">
                    Campus Trust Score ({reviews.length} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Projects & Demonstrations */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30 mb-8">
              <h2 className="font-headline-lg text-lg font-bold text-on-surface mb-1">
                Practical Work & Projects
              </h2>
              <p className="text-xs text-on-surface-variant mb-6">
                Verified showcase of projects created and enhanced through skill exchanges.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {portfolioItems.map((item: any) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold">
                          {item.category || 'Programming'}
                        </span>
                        <span className="material-symbols-outlined text-secondary text-base">verified</span>
                      </div>
                      <h3 className="text-sm font-bold text-on-surface mb-1.5">{item.title}</h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-primary font-bold hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Repository / Live Demo</span>
                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Peer Reviews */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30">
              <h2 className="font-headline-lg text-lg font-bold text-on-surface mb-1">
                Verified Student Endorsements
              </h2>
              <p className="text-xs text-on-surface-variant mb-6">
                Direct feedback written after completed reciprocal barter sessions.
              </p>

              <div className="space-y-4">
                {reviews.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={r.reviewer?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                          alt="Reviewer"
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <span className="text-xs font-bold text-on-surface block">
                            {r.reviewer?.full_name || 'Verified Student'}
                          </span>
                          <span className="text-[10px] text-outline">
                            {r.reviewer?.institution.split('(')[0]}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                            star
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-on-surface-variant italic mb-2 leading-relaxed">
                      "{r.comment}"
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {r.tags.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface text-[10px] font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <CreateSkillModal
        isOpen={isListSkillOpen}
        onClose={() => setIsListSkillOpen(false)}
        onSuccess={() => refreshProfile()}
      />
    </div>
  )
}
