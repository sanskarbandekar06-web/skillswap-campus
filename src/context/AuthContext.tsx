import React, { createContext, useContext, useState, useEffect } from 'react'
import { Profile } from '../types/database.types'
import { authService, SignUpData } from '../services/authService'
import { storage } from '../services/storageService'

interface AuthContextType {
  user: Profile | null
  isAuthenticated: boolean
  isLoading: boolean
  allProfiles: Profile[]
  signIn: (email: string, password?: string) => Promise<void>
  signUp: (data: SignUpData) => Promise<void>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<Profile>) => Promise<void>
  switchPersona: (personaId: string) => void
  completeOnboarding: (onboardingData: Partial<Profile>) => Promise<void>
  refreshProfile: () => void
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
  }, [])

  const signIn = async (email: string, password?: string) => {
    setIsLoading(true)
    try {
      const { profile } = await authService.signIn(email, password)
      setUser(profile)
      setAllProfiles(storage.getProfiles())
    } finally {
      setIsLoading(false)
    }
  }

  const signUp = async (data: SignUpData) => {
    setIsLoading(true)
    try {
      const { profile } = await authService.signUp(data)
      setUser(profile)
      setAllProfiles(storage.getProfiles())
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async () => {
    setIsLoading(true)
    try {
      await authService.signOut()
      // Fallback to guest or primary persona
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    const updated = await authService.updateProfile(updates)
    setUser(updated)
    setAllProfiles(storage.getProfiles())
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
        refreshProfile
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
