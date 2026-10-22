import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { authService } from '../../services/authService'

interface AuthModalProps {
  isOpen: boolean
  initialTab?: 'signin' | 'signup' | 'reset'
  onClose: () => void
  onSuccess: () => void
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialTab = 'signin',
  onClose,
  onSuccess
}) => {
  const { signIn, signUp } = useAuth()
  const { showToast } = useNotification()
  const [tab, setTab] = useState<'signin' | 'signup' | 'reset'>(initialTab)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [institution, setInstitution] = useState('Delhi Tech Campus (DTU)')
  const [major, setMajor] = useState('Computer Science')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      if (tab === 'signin') {
        await signIn(email, password)
        showToast('Welcome back to SkillSwap Campus!', 'success')
        onSuccess()
        onClose()
      } else if (tab === 'signup') {
        if (!fullName.trim()) throw new Error('Please enter your full name')
        await signUp({ email, password, fullName, institution, major })
        showToast('Account created successfully! Welcome to the network.', 'success')
        onSuccess()
        onClose()
      } else {
        await authService.resetPassword(email)
        showToast('Password recovery instructions sent to your campus email.', 'info')
        setTab('signin')
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/40 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 p-6 sm:p-8 overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute -top-16 -right-16 w-40 h-40 bg-primary-fixed/30 rounded-full blur-2xl pointer-events-none"></div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-outline hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center font-bold text-2xl shadow-md mb-3">
            S
          </div>
          <h2 className="font-headline-lg text-2xl font-bold text-on-surface tracking-tight">
            {tab === 'signin' && 'Sign in to SkillSwap'}
            {tab === 'signup' && 'Join SkillSwap Campus'}
            {tab === 'reset' && 'Reset your password'}
          </h2>
          <p className="text-sm text-on-surface-variant mt-1">
            {tab === 'signin' && 'Connect with verified students and swap skills.'}
            {tab === 'signup' && 'Zero currency, 100% reciprocal student barter network.'}
            {tab === 'reset' && 'Enter your university email to recover your account.'}
          </p>
        </div>

        {/* Mode Tabs */}
        {tab !== 'reset' && (
          <div className="flex items-center p-1 bg-surface-container-low rounded-xl mb-6">
            <button
              type="button"
              onClick={() => {
                setTab('signin')
                setError(null)
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                tab === 'signin'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('signup')
                setError(null)
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                tab === 'signup'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Create Account
            </button>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-error-container/50 border border-error/30 text-error text-xs flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aditi Rao"
                className="w-full h-11 px-3.5 bg-surface-container-lowest rounded-xl border border-outline-variant text-sm focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Campus or University Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. aditi.rao@dtu.ac.in"
              className="w-full h-11 px-3.5 bg-surface-container-lowest rounded-xl border border-outline-variant text-sm focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all"
            />
          </div>

          {tab !== 'reset' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-on-surface">Password</label>
                {tab === 'signin' && (
                  <button
                    type="button"
                    onClick={() => {
                      setTab('reset')
                      setError(null)
                    }}
                    className="text-xs text-primary hover:underline font-medium"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-3.5 bg-surface-container-lowest rounded-xl border border-outline-variant text-sm focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all"
              />
            </div>
          )}

          {tab === 'signup' && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1.5">Institution</label>
                <select
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full h-11 px-2.5 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs focus:border-primary-container outline-none cursor-pointer"
                >
                  <option>Delhi Tech Campus (DTU)</option>
                  <option>IIT Delhi (IITD)</option>
                  <option>NSUT Delhi</option>
                  <option>IIIT Delhi (IIITD)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1.5">Major</label>
                <input
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  placeholder="Computer Science"
                  className="w-full h-11 px-3 bg-surface-container-lowest rounded-xl border border-outline-variant text-xs focus:border-primary-container outline-none"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 mt-2 bg-primary-container text-on-primary font-semibold text-sm rounded-xl hover:bg-primary transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>
                  {tab === 'signin' && 'Sign In'}
                  {tab === 'signup' && 'Create Free Account'}
                  {tab === 'reset' && 'Send Recovery Email'}
                </span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        {tab === 'reset' && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setTab('signin')
                setError(null)
              }}
              className="text-xs text-primary hover:underline font-semibold"
            >
              ← Back to Sign In
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
