import React, { useState } from 'react'
import { Sidebar } from '../components/common/Sidebar'
import { Header } from '../components/common/Header'
import { FilterBar } from '../components/explore/FilterBar'
import { StudentSkillCard } from '../components/explore/StudentSkillCard'
import { ProposeSwapModal } from '../components/explore/ProposeSwapModal'
import { StudentProfileModal } from '../components/profile/StudentProfileModal'
import { CreateSkillModal } from '../components/skills/CreateSkillModal'
import { skillsService, SkillFilterOptions, StudentSkillCardData } from '../../src/services/skillsService'
import { useAuth } from '../context/AuthContext'

interface ExploreSkillsPageProps {
  onNavigate: (path: string) => void
}

export const ExploreSkillsPage: React.FC<ExploreSkillsPageProps> = ({ onNavigate }) => {
  const { refreshProfile } = useAuth()
  const [filters, setFilters] = useState<SkillFilterOptions>({
    category: 'All Categories',
    proficiency: 'Proficiency: Any',
    format: 'Format: All',
    campus: 'Delhi Tech Campus (DTU)',
    sortBy: 'relevant'
  })

  const [isListSkillOpen, setIsListSkillOpen] = useState(false)
  const [isProposeSwapOpen, setIsProposeSwapOpen] = useState(false)
  const [targetCard, setTargetCard] = useState<StudentSkillCardData | null>(null)
  const [profileStudentId, setProfileStudentId] = useState<string | null>(null)

  const cards = skillsService.getExploreStudentCards(filters)

  const handleFilterChange = (updates: Partial<SkillFilterOptions>) => {
    setFilters((prev) => ({ ...prev, ...updates }))
  }

  const handleReset = () => {
    setFilters({
      query: '',
      category: 'All Categories',
      proficiency: 'Proficiency: Any',
      format: 'Format: All',
      campus: 'Delhi Tech Campus (DTU)',
      sortBy: 'relevant'
    })
  }

  const handleToggleSave = (studentId: string) => {
    skillsService.toggleSaveSkill(studentId)
    refreshProfile()
  }

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen">
      <Sidebar
        currentPath="explore"
        onNavigate={onNavigate}
        onOpenListSkill={() => setIsListSkillOpen(true)}
      />

      <div className="pl-64">
        <Header
          onOpenListSkill={() => setIsListSkillOpen(true)}
          onNavigate={onNavigate}
          onSearchChange={(q) => handleFilterChange({ query: q })}
        />

        <main className="relative pt-20 w-full min-h-screen bg-surface px-8 py-6">
          <div className="max-w-7xl mx-auto flex flex-col w-full">
            {/* Filter Control Deck */}
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleReset}
              onOpenRequestModal={() => setIsListSkillOpen(true)}
            />

            {/* Student Skill Cards Grid */}
            {cards.length === 0 ? (
              <div className="text-center py-16 bg-surface-container-lowest rounded-2xl border border-dashed border-outline-variant/40 p-8">
                <span className="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
                <h3 className="text-base font-bold text-on-surface">No skill exchange matches found</h3>
                <p className="text-xs text-on-surface-variant max-w-md mx-auto mt-1 mb-4">
                  Try clearing your category or format filters to discover more verified student listings.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 bg-primary-container text-on-primary text-xs font-semibold rounded-xl shadow-xs"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {cards.map((card) => (
                  <StudentSkillCard
                    key={card.student.id}
                    card={card}
                    onProposeSwap={(c) => {
                      setTargetCard(c)
                      setIsProposeSwapOpen(true)
                    }}
                    onToggleSave={handleToggleSave}
                    onViewProfile={(id) => setProfileStudentId(id)}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <ProposeSwapModal
        isOpen={isProposeSwapOpen}
        targetCard={targetCard}
        onClose={() => setIsProposeSwapOpen(false)}
        onSuccess={() => refreshProfile()}
      />

      <CreateSkillModal
        isOpen={isListSkillOpen}
        onClose={() => setIsListSkillOpen(false)}
        onSuccess={() => refreshProfile()}
      />

      <StudentProfileModal
        isOpen={Boolean(profileStudentId)}
        studentId={profileStudentId}
        onClose={() => setProfileStudentId(null)}
        onProposeSwap={() => {
          if (profileStudentId) {
            const found = cards.find((c) => c.student.id === profileStudentId)
            if (found) {
              setTargetCard(found)
              setIsProposeSwapOpen(true)
            }
          }
        }}
      />
    </div>
  )
}
