import React from 'react'
import { SkillFilterOptions } from '../../services/skillsService'

interface FilterBarProps {
  filters: SkillFilterOptions
  onFilterChange: (updates: Partial<SkillFilterOptions>) => void
  onReset: () => void
  onOpenRequestModal: () => void
}

const CATEGORIES = [
  'All Categories',
  'UI/UX Design',
  'Programming & Dev',
  'Video & Motion',
  'Public Speaking & Case Prep',
  'Languages',
  'Data Science & AI'
]

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onReset,
  onOpenRequestModal
}) => {
  return (
    <div className="flex flex-col gap-5 mb-8">
      {/* Top Action / Context Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs uppercase tracking-wide font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
              Peer Knowledge Market
            </span>
            <span className="font-label-sm text-xs text-on-surface-variant font-semibold">
              Delhi NCR Hub
            </span>
          </div>
          <h1 className="font-display-lg text-3xl md:text-4xl text-on-surface tracking-tight font-extrabold">
            Explore Skill Exchanges
          </h1>
          <p className="font-body-md text-sm text-on-surface-variant max-w-2xl">
            Match directly with verified campus peers to trade crafts, code, and creative skills. Pure 1-on-1 reciprocal barter—no fees, zero currency.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            type="button"
            onClick={onOpenRequestModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-sm transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-lg text-primary">add_circle</span>
            <span>Post Skill Request</span>
          </button>
        </div>
      </div>

      {/* Omnisearch Bar with Integrated Campus Quick-Select */}
      <div className="p-2 bg-surface-container-lowest rounded-2xl shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center gap-2 border border-outline-variant/30">
        <div className="relative flex-1 flex items-center">
          <span className="material-symbols-outlined absolute left-4 text-outline text-xl pointer-events-none">
            search
          </span>
          <input
            id="skillOmnisearch"
            type="text"
            value={filters.query || ''}
            onChange={(e) => onFilterChange({ query: e.target.value })}
            placeholder="Search by skill, topic, software (e.g. Figma, React, Python), or student name..."
            className="w-full h-12 pl-12 pr-4 bg-transparent text-on-surface placeholder:text-outline text-sm outline-none font-medium"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 mr-3 text-[10px] font-bold text-outline-variant bg-surface-container rounded-md">
            ⌘K
          </kbd>
        </div>

        <div className="hidden lg:block w-px h-8 bg-surface-container"></div>

        {/* Campus Quick Select */}
        <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded-xl">
          <span className="material-symbols-outlined text-secondary text-base">location_on</span>
          <select
            value={filters.campus || 'Delhi Tech Campus (DTU)'}
            onChange={(e) => onFilterChange({ campus: e.target.value })}
            className="bg-transparent text-xs font-semibold text-on-surface focus:outline-none cursor-pointer pr-4 py-1.5"
          >
            <option>Delhi Tech Campus (DTU)</option>
            <option>All Delhi NCR Campuses (IITD, NSUT, IIITD)</option>
            <option>National Remote Exchanges</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => {}}
          className="h-11 px-6 rounded-xl bg-primary-container text-on-primary font-semibold text-sm hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <span>Find Swaps</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>

      {/* Multi-Filter Matrix */}
      <div className="flex flex-col gap-3">
        {/* Category Chips Scroll Track */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-nowrap">
          <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mr-1 font-bold">
            Categories:
          </span>
          {CATEGORIES.map((cat) => {
            const isSelected = (filters.category || 'All Categories') === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onFilterChange({ category: cat })}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container border border-outline-variant/30'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Secondary Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Proficiency Dropdown */}
            <div className="relative">
              <select
                value={filters.proficiency || 'Proficiency: Any'}
                onChange={(e) => onFilterChange({ proficiency: e.target.value })}
                className="appearance-none h-9 pl-3.5 pr-8 rounded-lg bg-surface-container-lowest text-xs font-medium text-on-surface hover:bg-surface-container cursor-pointer focus:outline-none shadow-sm border border-outline-variant/30"
              >
                <option>Proficiency: Any</option>
                <option>Beginner Friendly</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>Portfolio Ready</option>
              </select>
              <span className="material-symbols-outlined text-outline text-base absolute right-2 top-2 pointer-events-none">
                expand_more
              </span>
            </div>

            {/* Format Dropdown */}
            <div className="relative">
              <select
                value={filters.format || 'Format: All'}
                onChange={(e) => onFilterChange({ format: e.target.value })}
                className="appearance-none h-9 pl-3.5 pr-8 rounded-lg bg-surface-container-lowest text-xs font-medium text-on-surface hover:bg-surface-container cursor-pointer focus:outline-none shadow-sm border border-outline-variant/30"
              >
                <option>Format: All (In-Person & Online)</option>
                <option>Campus In-Person Only</option>
                <option>Google Meet / Remote Only</option>
              </select>
              <span className="material-symbols-outlined text-outline text-base absolute right-2 top-2 pointer-events-none">
                expand_more
              </span>
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={filters.sortBy || 'relevant'}
                onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
                className="appearance-none h-9 pl-3.5 pr-8 rounded-lg bg-surface-container-lowest text-xs font-medium text-on-surface hover:bg-surface-container cursor-pointer focus:outline-none shadow-sm border border-outline-variant/30"
              >
                <option value="relevant">Sort: Most Relevant</option>
                <option value="rating">Highest Campus Rating</option>
                <option value="swaps">Most Swaps Completed</option>
                <option value="recent">Recently Active</option>
              </select>
              <span className="material-symbols-outlined text-outline text-base absolute right-2 top-2 pointer-events-none">
                expand_more
              </span>
            </div>
          </div>

          {/* Reset Filters */}
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            <span>Reset filters</span>
          </button>
        </div>
      </div>
    </div>
  )
}
