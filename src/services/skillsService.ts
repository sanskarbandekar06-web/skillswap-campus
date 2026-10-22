import { storage } from './storageService'
import { Profile, StudentSkill } from '../types/database.types'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export interface SkillFilterOptions {
  query?: string
  category?: string
  proficiency?: string
  format?: string
  campus?: string
  sortBy?: 'relevant' | 'rating' | 'swaps' | 'recent'
}

export interface StudentSkillCardData {
  student: Profile
  teachSkills: StudentSkill[]
  learnSkills: StudentSkill[]
  isSaved?: boolean
}

const isValidUUID = (id: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)

export const skillsService = {
  getAllStudentSkills(): StudentSkill[] {
    return storage.getSkills()
  },

  getSkillsByUserId(userId: string): StudentSkill[] {
    return storage.getSkills().filter((s) => s.user_id === userId && s.is_active)
  },

  getExploreStudentCards(filters: SkillFilterOptions = {}): StudentSkillCardData[] {
    const currentUserId = storage.getCurrentUserId()
    const profiles = storage.getProfiles().filter((p) => p.id !== currentUserId)
    const allSkills = storage.getSkills().filter((s) => s.is_active)
    const savedIds = storage.getSavedSkillIds()

    let results: StudentSkillCardData[] = profiles.map((student) => {
      const teachSkills = allSkills.filter((s) => s.user_id === student.id && s.skill_type === 'teach')
      const learnSkills = allSkills.filter((s) => s.user_id === student.id && s.skill_type === 'learn')
      const isSaved = savedIds.includes(student.id)
      return { student, teachSkills, learnSkills, isSaved }
    })

    // Filter by query (searches skill name, category, student name, or bio)
    if (filters.query && filters.query.trim()) {
      const q = filters.query.toLowerCase().trim()
      results = results.filter((card) => {
        const matchesName = card.student.full_name.toLowerCase().includes(q)
        const matchesMajor = card.student.major.toLowerCase().includes(q)
        const matchesBio = (card.student.bio || '').toLowerCase().includes(q)
        const matchesTeach = card.teachSkills.some(
          (s) => s.skill_name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
        )
        const matchesLearn = card.learnSkills.some(
          (s) => s.skill_name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
        )
        return matchesName || matchesMajor || matchesBio || matchesTeach || matchesLearn
      })
    }

    // Filter by category
    if (filters.category && filters.category !== 'All Categories') {
      results = results.filter((card) =>
        card.teachSkills.some((s) => s.category.toLowerCase() === filters.category!.toLowerCase()) ||
        card.learnSkills.some((s) => s.category.toLowerCase() === filters.category!.toLowerCase())
      )
    }

    // Filter by proficiency
    if (filters.proficiency && filters.proficiency !== 'Proficiency: Any') {
      results = results.filter((card) =>
        card.teachSkills.some((s) => s.proficiency === filters.proficiency)
      )
    }

    // Filter by format
    if (filters.format && !filters.format.includes('All')) {
      results = results.filter((card) => {
        if (filters.format?.includes('In-Person')) {
          return card.student.preferred_format.includes('In-Person')
        }
        if (filters.format?.includes('Remote')) {
          return card.student.preferred_format.includes('Remote') || card.student.preferred_format.includes('Google Meet')
        }
        return true
      })
    }

    // Filter by campus
    if (filters.campus && !filters.campus.includes('All')) {
      const campusKeyword = filters.campus.includes('DTU') ? 'DTU' : filters.campus
      results = results.filter((card) =>
        card.student.institution.includes(campusKeyword) || (card.student.campus_hub || '').includes(campusKeyword)
      )
    }

    // Sorting
    if (filters.sortBy === 'rating') {
      results.sort((a, b) => b.student.rating_avg - a.student.rating_avg)
    } else if (filters.sortBy === 'swaps') {
      results.sort((a, b) => b.student.swaps_completed - a.student.swaps_completed)
    } else if (filters.sortBy === 'recent') {
      results.sort((a, b) => new Date(b.student.created_at).getTime() - new Date(a.student.created_at).getTime())
    }

    return results
  },

  createSkill(skill: Omit<StudentSkill, 'id' | 'created_at' | 'updated_at'>): StudentSkill {
    const all = storage.getSkills()
    const newSkill: StudentSkill = {
      ...skill,
      id: `skill-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    all.push(newSkill)
    storage.saveSkills(all)

    if (isSupabaseConfigured && isValidUUID(skill.user_id)) {
      supabase
        .from('student_skills')
        .insert([{
          user_id: skill.user_id,
          skill_name: skill.skill_name,
          category: skill.category,
          skill_type: skill.skill_type,
          proficiency: skill.proficiency,
          description: skill.description,
          is_active: skill.is_active ?? true
        }])
        .then(({ error }) => {
          if (error) {
            console.warn('Supabase student_skills insert error:', error.message)
          }
        })
    }

    return newSkill
  },

  updateSkill(id: string, updates: Partial<StudentSkill>): StudentSkill {
    const all = storage.getSkills()
    const idx = all.findIndex((s) => s.id === id)
    if (idx === -1) throw new Error('Skill not found')

    const updated = {
      ...all[idx],
      ...updates,
      updated_at: new Date().toISOString()
    }
    all[idx] = updated
    storage.saveSkills(all)

    if (isSupabaseConfigured && isValidUUID(id)) {
      supabase
        .from('student_skills')
        .update(updates)
        .eq('id', id)
        .then(({ error }) => {
          if (error) console.warn('Supabase student_skills update error:', error.message)
        })
    }

    return updated
  },

  deleteSkill(id: string): void {
    const all = storage.getSkills()
    storage.saveSkills(all.filter((s) => s.id !== id))

    if (isSupabaseConfigured && isValidUUID(id)) {
      supabase
        .from('student_skills')
        .delete()
        .eq('id', id)
        .then(({ error }) => {
          if (error) console.warn('Supabase student_skills delete error:', error.message)
        })
    }
  },

  toggleSaveSkill(studentId: string): boolean {
    const saved = storage.getSavedSkillIds()
    const idx = saved.indexOf(studentId)
    let isSavedNow = false
    if (idx >= 0) {
      saved.splice(idx, 1)
      isSavedNow = false
    } else {
      saved.push(studentId)
      isSavedNow = true
    }
    storage.saveSavedSkillIds(saved)
    return isSavedNow
  }
}
