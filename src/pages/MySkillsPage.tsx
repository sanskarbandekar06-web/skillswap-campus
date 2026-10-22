import React, { useState } from 'react'
import { Sidebar } from '../components/common/Sidebar'
import { Header } from '../components/common/Header'
import { CreateSkillModal } from '../components/skills/CreateSkillModal'
import { useAuth } from '../context/AuthContext'
import { skillsService } from '../services/skillsService'

interface MySkillsPageProps {
  onNavigate: (path: string) => void
}

export const MySkillsPage: React.FC<MySkillsPageProps> = ({ onNavigate }) => {
  const { user, refreshProfile } = useAuth()
  const [isListSkillOpen, setIsListSkillOpen] = useState(false)

  const userSkills = user ? skillsService.getSkillsByUserId(user.id) : []
  const teachSkills = userSkills.filter((s) => s.skill_type === 'teach')
  const learnSkills = userSkills.filter((s) => s.skill_type === 'learn')

  const handleDelete = (id: string) => {
    skillsService.deleteSkill(id)
    refreshProfile()
  }

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen">
      <Sidebar
        currentPath="my-skills"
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant/20 mb-8">
              <div>
                <h1 className="font-headline-lg text-3xl font-extrabold text-on-surface tracking-tight">
                  My Campus Skills & Wishlist
                </h1>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Manage the skills you offer to teach and the topics you wish to learn from university peers.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsListSkillOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-secondary text-on-secondary font-bold text-xs hover:bg-on-secondary-fixed-variant transition-all shadow-sm flex items-center gap-1.5 self-start sm:self-auto"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>List a New Skill</span>
              </button>
            </div>

            {/* Split Grid: Skills I Can Teach vs Skills I Want to Learn */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Teaching Active */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-secondary/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant/20">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                        <span className="material-symbols-outlined text-xl">bolt</span>
                      </div>
                      <div>
                        <h3 className="font-headline-lg text-lg font-bold text-on-surface">Skills I Can Teach</h3>
                        <span className="text-xs text-secondary font-semibold">Active Offerings</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                      {teachSkills.length} Active
                    </span>
                  </div>

                  <div className="space-y-3">
                    {teachSkills.length === 0 ? (
                      <p className="text-xs text-outline py-6 text-center">
                        No skills listed yet. Add what you know to unlock reciprocal barter!
                      </p>
                    ) : (
                      teachSkills.map((s) => (
                        <div
                          key={s.id}
                          className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="text-sm font-bold text-on-surface">{s.skill_name}</h4>
                              <span className="px-2 py-0.5 rounded-full bg-secondary-container/60 text-secondary text-[10px] font-bold">
                                {s.proficiency}
                              </span>
                            </div>
                            <span className="text-xs text-outline">{s.category}</span>
                            {s.description && (
                              <p className="text-xs text-on-surface-variant mt-1.5 line-clamp-2">
                                {s.description}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDelete(s.id)}
                            className="p-2 text-outline hover:text-error transition-colors"
                            title="Delete skill listing"
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Learning Goals */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-primary-container/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant/20">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                        <span className="material-symbols-outlined text-xl">school</span>
                      </div>
                      <div>
                        <h3 className="font-headline-lg text-lg font-bold text-on-surface">Skills I Want to Learn</h3>
                        <span className="text-xs text-primary font-semibold">Campus Wishlist</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-bold">
                      {learnSkills.length} Goals
                    </span>
                  </div>

                  <div className="space-y-3">
                    {learnSkills.length === 0 ? (
                      <p className="text-xs text-outline py-6 text-center">
                        Your wishlist is empty. Add topics you wish to learn from campus peers!
                      </p>
                    ) : (
                      learnSkills.map((s) => (
                        <div
                          key={s.id}
                          className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="text-sm font-bold text-on-surface">{s.skill_name}</h4>
                              <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold">
                                {s.proficiency}
                              </span>
                            </div>
                            <span className="text-xs text-outline">{s.category}</span>
                            {s.description && (
                              <p className="text-xs text-on-surface-variant mt-1.5 line-clamp-2">
                                {s.description}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDelete(s.id)}
                            className="p-2 text-outline hover:text-error transition-colors"
                            title="Delete wishlist item"
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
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
