import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { storage } from './storageService'
import { Profile } from '../types/database.types'

export interface SignUpData {
  email: string
  password: string
  fullName: string
  institution?: string
  major?: string
}

export const authService = {
  async getSession() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.getSession()
      if (error) throw error
      return data.session
    }
    return {
      user: {
        id: storage.getCurrentUserId(),
        email: this.getCurrentProfile()?.email || 'aditi.rao@dtu.ac.in'
      }
    }
  },

  getCurrentProfile(): Profile | null {
    const currentId = storage.getCurrentUserId()
    const profiles = storage.getProfiles()
    return profiles.find((p) => p.id === currentId) || profiles[0] || null
  },

  async signUp(data: SignUpData): Promise<{ user: any; profile: Profile }> {
    if (isSupabaseConfigured) {
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
            institution: data.institution || 'Delhi Tech Campus (DTU)',
            major: data.major || 'Computer Science'
          }
        }
      })
      if (error) throw error

      const newProfile: Profile = {
        id: authData.user?.id || `user-${Date.now()}`,
        full_name: data.fullName,
        email: data.email,
        institution: data.institution || 'Delhi Tech Campus (DTU)',
        major: data.major || 'Computer Science',
        academic_year: 'Year 1',
        term: 'Semester 1',
        preferred_format: 'Hybrid (In-Person & Remote)',
        availability: 'Weekday Evenings',
        is_verified: true,
        is_onboarded: false,
        swaps_completed: 0,
        rating_avg: 5.0,
        rating_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      const { error: pError } = await supabase.from('profiles').insert([newProfile])
      if (pError) console.warn('Supabase profile creation sync error:', pError)

      return { user: authData.user, profile: newProfile }
    }

    // Local mode
    const newId = `user-${Date.now()}`
    const newProfile: Profile = {
      id: newId,
      full_name: data.fullName,
      email: data.email,
      institution: data.institution || 'Delhi Tech Campus (DTU)',
      campus_hub: 'North Campus',
      major: data.major || 'Computer Science',
      academic_year: 'Year 1',
      term: 'Semester 1',
      bio: 'New student on SkillSwap Campus ready to learn and exchange skills!',
      preferred_format: 'Hybrid (In-Person & Remote)',
      availability: 'Weekday Evenings',
      is_verified: true,
      is_onboarded: false,
      swaps_completed: 0,
      rating_avg: 5.0,
      rating_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    const profiles = storage.getProfiles()
    profiles.push(newProfile)
    storage.saveProfiles(profiles)
    storage.setCurrentUserId(newId)

    return { user: { id: newId, email: data.email }, profile: newProfile }
  },

  async signIn(email: string, _password?: string): Promise<{ profile: Profile }> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: _password || 'Password123!'
      })
      if (error) throw error

      const { data: pData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single()

      if (pData) {
        storage.setCurrentUserId(pData.id)
        return { profile: pData as Profile }
      }
    }

    // Local mode: match by email or fallback to Aditi Rao
    const profiles = storage.getProfiles()
    const found = profiles.find((p) => p.email?.toLowerCase() === email.toLowerCase())
    if (found) {
      storage.setCurrentUserId(found.id)
      return { profile: found }
    }

    // If student isn't found, auto-create student account
    const newId = `user-${Date.now()}`
    const createdProfile: Profile = {
      id: newId,
      full_name: email.split('@')[0],
      email,
      institution: 'Delhi Tech Campus (DTU)',
      campus_hub: 'Main Campus',
      major: 'Computer Science',
      academic_year: 'Year 2',
      term: 'Semester 3',
      bio: 'Ready to trade skills with peers!',
      preferred_format: 'Hybrid (In-Person & Remote)',
      availability: 'Flexible',
      is_verified: true,
      is_onboarded: false,
      swaps_completed: 0,
      rating_avg: 5.0,
      rating_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    profiles.push(createdProfile)
    storage.saveProfiles(profiles)
    storage.setCurrentUserId(newId)
    return { profile: createdProfile }
  },

  async signOut(): Promise<void> {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut()
    }
    // In local mode, sign out resets current user to guest or allows signing back in
  },

  async resetPassword(email: string): Promise<boolean> {
    if (isSupabaseConfigured) {
      const { error } = await supabase.auth.resetPasswordForEmail(email)
      if (error) throw error
      return true
    }
    return true
  },

  async updateProfile(updates: Partial<Profile>): Promise<Profile> {
    const currentId = storage.getCurrentUserId()
    const profiles = storage.getProfiles()
    const index = profiles.findIndex((p) => p.id === currentId)
    if (index === -1) throw new Error('Profile not found')

    const updated = {
      ...profiles[index],
      ...updates,
      updated_at: new Date().toISOString()
    }

    profiles[index] = updated
    storage.saveProfiles(profiles)

    if (isSupabaseConfigured) {
      await supabase.from('profiles').update(updates).eq('id', currentId)
    }

    return updated
  },

  switchPersona(personaId: string): Profile | null {
    const profiles = storage.getProfiles()
    const p = profiles.find((item) => item.id === personaId)
    if (p) {
      storage.setCurrentUserId(p.id)
      return p
    }
    return null
  }
}
