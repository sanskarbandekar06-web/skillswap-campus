import React, { createContext, useContext, useState, useEffect } from 'react'
import { Profile } from '../types/database.types'
import { authService, SignUpData, SignUpResult } from '../services/authService'
import { storage } from '../services/storageService'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

interface AuthContextType {
  user: Profile | null
  isAuthenticated: boolean
  isLoading: boolean
  allProfiles: Profile[]
  signIn: (email: string, password?: string) => Promise<Profile>
  signUp: (data: SignUpData) => Promise<SignUpResult>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<Profile>) => Promise<Profile>
  switchPersona: (personaId: string) => void
  completeOnboarding: (onboardingData: Partial<Profile>) => Promise<void>
  refreshProfile: () => void
  resendConfirmation: (email: string) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [allProfiles, setAllProfiles] = useState<Profile[]>([])

  const loadCurrentState = () => {
    const profiles = storage.getProfiles()
    setAllProfiles(profiles)
    const current = authService.getCurrentProfile()
    setUser(current)
    setIsLoading(false)
  }

  useEffect(() => {
    loadCurrentState()

    if (isSupabaseConfigured) {
      // Check current session on mount
      supabase.auth.getSession().then(({ data }) => {
        if (data.session?.user) {
          authService.getProfileById(data.session.user.id).then((p) => {
            if (p) {
              setUser(p)
              storage.setCurrentUserId(p.id)
            }
          })
        }
      })

      // Subscribe to live auth state changes (e.g. email verification callback, sign-in, token refresh)
      const { data: authListener } = supabase.auth.onAuthStateChange(
        async (event, session) => {
          if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
            if (session?.user) {
              const p = await authService.getProfileById(session.user.id)
              if (p) {
                setUser(p)
                storage.setCurrentUserId(p.id)
                setAllProfiles(storage.getProfiles())
              }
            }
          } else if (event === 'SIGNED_OUT') {
            setUser(null)
          }
        }
      )

      return () => {
        authListener?.subscription?.unsubscribe()
      }
    }
  }, [])

  const signIn = async (email: string, password?: string): Promise<Profile> => {
    setIsLoading(true)
    try {
      const { profile } = await authService.signIn(email, password)
      setUser(profile)
      setAllProfiles(storage.getProfiles())
      return profile
    } finally {
      setIsLoading(false)
    }
  }

  const signUp = async (data: SignUpData): Promise<SignUpResult> => {
    setIsLoading(true)
    try {
      const result = await authService.signUp(data)
      if (result.profile) {
        setUser(result.profile)
      }
      setAllProfiles(storage.getProfiles())
      return result
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async () => {
    setIsLoading(true)
    try {
      await authService.signOut()
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<Profile>): Promise<Profile> => {
    const updated = await authService.updateProfile(updates)
    setUser(updated)
    setAllProfiles(storage.getProfiles())
    return updated
  }

  const completeOnboarding = async (onboardingData: Partial<Profile>) => {
    await updateProfile({
      ...onboardingData,
      is_onboarded: true
    })
  }

  const switchPersona = (personaId: string) => {
    const switched = authService.switchPersona(personaId)
    if (switched) {
      setUser(switched)
      setAllProfiles(storage.getProfiles())
    }
  }

  const refreshProfile = () => {
    loadCurrentState()
  }

  const resendConfirmation = async (email: string): Promise<boolean> => {
    return authService.resendConfirmation(email)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        allProfiles,
        signIn,
        signUp,
        signOut,
        updateProfile,
        switchPersona,
        completeOnboarding,
        refreshProfile,
        resendConfirmation
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
