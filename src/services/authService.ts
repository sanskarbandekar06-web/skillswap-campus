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

export interface SignUpResult {
  user: any
  profile: Profile | null
  session?: any
  emailConfirmationRequired: boolean
}

const isValidUUID = (id: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)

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

  async getProfileById(userId: string): Promise<Profile | null> {
    if (isSupabaseConfigured && isValidUUID(userId)) {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle()
      if (error) {
        console.warn('Error fetching profile by id:', error.message)
      }
      if (data) return data as Profile
    }
    const profiles = storage.getProfiles()
    return profiles.find((p) => p.id === userId) || null
  },

  async signUp(data: SignUpData): Promise<SignUpResult> {
    if (isSupabaseConfigured) {
      const redirectOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173'
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
            institution: data.institution || 'Delhi Tech Campus (DTU)',
            major: data.major || 'Computer Science'
          },
          emailRedirectTo: redirectOrigin
        }
      })
      if (error) throw error

      const user = authData.user
      const session = authData.session

      // If Supabase has email confirmation enabled or user/session is missing
      if (!session || !user) {
        return {
          user,
          profile: null,
          session: null,
          emailConfirmationRequired: true
        }
      }

      // If session exists immediately (e.g. email confirmation disabled or auto-confirmed)
      const { data: pData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle()

      let activeProfile: Profile
      if (pData) {
        activeProfile = pData as Profile
      } else {
        // Safe fallback insert under authenticated session
        const newProfile: Profile = {
          id: user.id,
          full_name: data.fullName,
          email: data.email,
          institution: data.institution || 'Delhi Tech Campus (DTU)',
          major: data.major || 'Computer Science',
          campus_hub: 'North Campus',
          academic_year: 'Year 1',
          term: 'Semester 1',
          preferred_format: 'Hybrid (In-Person & Remote)',
          availability: 'Weekday Evenings & Weekends',
          is_verified: true,
          is_onboarded: false,
          swaps_completed: 0,
          rating_avg: 5.0,
          rating_count: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
        await supabase.from('profiles').insert([newProfile])
        activeProfile = newProfile
      }

      storage.setCurrentUserId(activeProfile.id)
      const profiles = storage.getProfiles()
      const existingIdx = profiles.findIndex((p) => p.id === activeProfile.id)
      if (existingIdx >= 0) profiles[existingIdx] = activeProfile
      else profiles.push(activeProfile)
      storage.saveProfiles(profiles)

      return {
        user,
        profile: activeProfile,
        session,
        emailConfirmationRequired: false
      }
    }

    // Local mode (offline or unconfigured)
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
      availability: 'Weekday Evenings & Weekends',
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

    return {
      user: { id: newId, email: data.email },
      profile: newProfile,
      session: null,
      emailConfirmationRequired: false
    }
  },

  async signIn(email: string, password?: string): Promise<{ profile: Profile; session?: any }> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: password || 'Password123!'
      })
      if (error) throw error

      // Retrieve existing profile created by database trigger or signup
      const { data: pData, error: pError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle()

      if (pError) {
        console.warn('Error retrieving profile on signin:', pError.message)
      }

      let activeProfile: Profile
      if (pData) {
        activeProfile = pData as Profile
      } else {
        // Fallback insert if trigger hasn't fired yet
        activeProfile = {
          id: data.user.id,
          full_name: data.user.user_metadata?.full_name || email.split('@')[0],
          email: data.user.email,
          institution: data.user.user_metadata?.institution || 'Delhi Tech Campus (DTU)',
          major: data.user.user_metadata?.major || 'Computer Science',
          campus_hub: 'North Campus',
          academic_year: 'Year 1',
          term: 'Semester 1',
          preferred_format: 'Hybrid (In-Person & Remote)',
          availability: 'Weekday Evenings & Weekends',
          is_verified: true,
          is_onboarded: false,
          swaps_completed: 0,
          rating_avg: 5.0,
          rating_count: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
        await supabase.from('profiles').insert([activeProfile])
      }

      storage.setCurrentUserId(activeProfile.id)
      const profiles = storage.getProfiles()
      const existingIdx = profiles.findIndex((p) => p.id === activeProfile.id)
      if (existingIdx >= 0) profiles[existingIdx] = activeProfile
      else profiles.push(activeProfile)
      storage.saveProfiles(profiles)

      return { profile: activeProfile, session: data.session }
    }

    // Local mode: match by email or fallback to Aditi Rao
    const profiles = storage.getProfiles()
    const found = profiles.find((p) => p.email?.toLowerCase() === email.toLowerCase())
    if (found) {
      storage.setCurrentUserId(found.id)
      return { profile: found }
    }

    // If student isn't found in local mode, auto-create student account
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
  },

  async resetPassword(email: string): Promise<boolean> {
    if (isSupabaseConfigured) {
      const redirectOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173'
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectOrigin
      })
      if (error) throw error
      return true
    }
    return true
  },

  async resendConfirmation(email: string): Promise<boolean> {
    if (isSupabaseConfigured) {
      const redirectOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173'
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: {
          emailRedirectTo: redirectOrigin
        }
      })
      if (error) throw error
      return true
    }
    return true
  },

  async updateProfile(updates: Partial<Profile>): Promise<Profile> {
    let targetId = storage.getCurrentUserId()
    if (isSupabaseConfigured) {
      const { data } = await supabase.auth.getSession()
      if (data.session?.user?.id) {
        targetId = data.session.user.id
      }
    }

    // Update existing profile in Supabase only if valid UUID
    if (isSupabaseConfigured && isValidUUID(targetId)) {
      const { data: updatedDb, error } = await supabase
        .from('profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', targetId)
        .select()
        .maybeSingle()

      if (error) {
        console.warn('Supabase profile update warning:', error.message)
      } else if (updatedDb) {
        const profiles = storage.getProfiles()
        const idx = profiles.findIndex((p) => p.id === targetId)
        if (idx !== -1) {
          profiles[idx] = updatedDb as Profile
        } else {
          profiles.push(updatedDb as Profile)
        }
        storage.saveProfiles(profiles)
        return updatedDb as Profile
      }
    }

    // Local storage fallback
    const profiles = storage.getProfiles()
    const index = profiles.findIndex((p) => p.id === targetId)
    if (index === -1) {
      const newProf: Profile = {
        id: targetId,
        full_name: updates.full_name || 'Student',
        email: updates.email || '',
        institution: updates.institution || 'Delhi Tech Campus (DTU)',
        major: updates.major || 'Computer Science',
        academic_year: updates.academic_year || 'Year 1',
        term: updates.term || 'Semester 1',
        preferred_format: updates.preferred_format || 'Hybrid (In-Person & Remote)',
        availability: updates.availability || 'Weekday Evenings & Weekends',
        is_verified: true,
        is_onboarded: Boolean(updates.is_onboarded),
        swaps_completed: 0,
        rating_avg: 5.0,
        rating_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ...updates
      }
      profiles.push(newProf)
      storage.saveProfiles(profiles)
      return newProf
    }

    const updated = {
      ...profiles[index],
      ...updates,
      updated_at: new Date().toISOString()
    }

    profiles[index] = updated
    storage.saveProfiles(profiles)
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
