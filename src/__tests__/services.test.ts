import { describe, it, expect, beforeEach } from 'vitest'
import { storage } from '../services/storageService'
import { authService, AuthRateLimitError, isRateLimitError } from '../services/authService'
import { skillsService } from '../services/skillsService'
import { matchingService } from '../services/matchingService'
import { exchangeService } from '../services/exchangeService'
import { sessionService } from '../services/sessionService'
import { messageService } from '../services/messageService'
import { notificationService } from '../services/notificationService'
import { reviewService } from '../services/reviewService'

describe('SkillSwap Campus - Automated Core Service Tests', () => {
  beforeEach(() => {
    storage.resetToDefault()
  })

  describe('1. Authentication & Profile Service', () => {
    it('initializes with default verified student profile (Aditi Rao)', () => {
      const profile = authService.getCurrentProfile()
      expect(profile).not.toBeNull()
      expect(profile?.full_name).toBe('Aditi Rao')
      expect(profile?.institution).toContain('DTU')
      expect(profile?.is_verified).toBe(true)
    })

    it('updates student profile data correctly', async () => {
      const updated = await authService.updateProfile({
        major: 'Artificial Intelligence & Robotics',
        bio: 'Updated student bio for semester 6'
      })
      expect(updated.major).toBe('Artificial Intelligence & Robotics')
      expect(updated.bio).toBe('Updated student bio for semester 6')

      const current = authService.getCurrentProfile()
      expect(current?.major).toBe('Artificial Intelligence & Robotics')
    })

    it('switches between student personas seamlessly', () => {
      const rohan = authService.switchPersona('user-rohan-002')
      expect(rohan?.full_name).toBe('Rohan Verma')
      expect(storage.getCurrentUserId()).toBe('user-rohan-002')

      const aditi = authService.switchPersona('user-aditi-001')
      expect(aditi?.full_name).toBe('Aditi Rao')
      expect(storage.getCurrentUserId()).toBe('user-aditi-001')
    })

    it('accepts personal email addresses (Gmail, Outlook, Yahoo) without university domain restrictions', async () => {
      try {
        const personalEmail = `student.test.${Date.now()}@gmail.com`
        const result = await authService.signUp({
          email: personalEmail,
          password: 'Password123!Secure',
          fullName: 'Priya Personal Account',
          institution: 'NSUT Delhi',
          major: 'Information Technology'
        })

        expect(result).toBeDefined()
        expect(result.user).toBeDefined()
        // Institution must remain separate from personal email domain
        if (result.profile) {
          expect(result.profile.institution).toBe('NSUT Delhi')
          expect(result.profile.email).toBe(personalEmail)
        }
      } catch (err: any) {
        if (isRateLimitError(err)) {
          expect(err.isRateLimit).toBe(true)
        } else {
          throw err
        }
      }
    })

    it('validates standard email format and rejects malformed addresses', async () => {
      await expect(
        authService.signUp({
          email: 'not-an-email-address',
          password: 'Password123!',
          fullName: 'Invalid User',
          institution: 'Delhi Tech Campus (DTU)',
          major: 'Computer Science'
        })
      ).rejects.toThrow(/valid email address/)
    })

    it('identifies and structures Supabase email rate limit errors correctly', () => {
      const rawRateLimit = new Error('AuthApiError: email rate limit exceeded')
      expect(isRateLimitError(rawRateLimit)).toBe(true)

      const customRateLimit = new AuthRateLimitError()
      expect(isRateLimitError(customRateLimit)).toBe(true)
      expect(customRateLimit.message).toContain('rate limit')
      expect(customRateLimit.message).toContain('3–4')

      const unrelatedError = new Error('Invalid login credentials')
      expect(isRateLimitError(unrelatedError)).toBe(false)
    })

    it('updates existing profile on onboarding without creating duplicate records', async () => {
      const initialCount = storage.getProfiles().length
      const updated = await authService.updateProfile({
        is_onboarded: true,
        academic_year: 'Year 4',
        bio: 'Ready for campus capstone barter'
      })

      expect(updated.is_onboarded).toBe(true)
      expect(updated.academic_year).toBe('Year 4')

      // Assert no duplicate profiles were created
      const afterCount = storage.getProfiles().length
      expect(afterCount).toBe(initialCount)
    })
  })

  describe('2. Skills Discovery & Management Service', () => {
    it('returns student skill cards excluding current user', () => {
      const cards = skillsService.getExploreStudentCards()
      expect(cards.length).toBeGreaterThan(0)
      // Current user (Aditi) should not see herself in marketplace
      expect(cards.every((c) => c.student.id !== 'user-aditi-001')).toBe(true)
    })

    it('filters skill cards by search query accurately', () => {
      const figmaMatches = skillsService.getExploreStudentCards({ query: 'Figma' })
      expect(figmaMatches.length).toBeGreaterThan(0)
      expect(figmaMatches.some((c) => c.student.full_name === 'Rohan Verma')).toBe(true)
    })

    it('filters skill cards by category', () => {
      const uiuxCards = skillsService.getExploreStudentCards({ category: 'UI/UX Design' })
      expect(uiuxCards.length).toBeGreaterThan(0)
      expect(
        uiuxCards.every((c) =>
          c.teachSkills.some((s) => s.category === 'UI/UX Design') ||
          c.learnSkills.some((s) => s.category === 'UI/UX Design')
        )
      ).toBe(true)
    })

    it('creates, updates, and deletes student skill listings', () => {
      const newSkill = skillsService.createSkill({
        user_id: 'user-aditi-001',
        skill_name: 'TypeScript Advanced Patterns',
        category: 'Programming & Dev',
        skill_type: 'teach',
        proficiency: 'Advanced',
        description: 'Generics, utility types, and AST transformations',
        is_active: true
      })

      expect(newSkill.id).toBeDefined()
      expect(newSkill.skill_name).toBe('TypeScript Advanced Patterns')

      const updated = skillsService.updateSkill(newSkill.id, { proficiency: 'Portfolio Ready' })
      expect(updated.proficiency).toBe('Portfolio Ready')

      skillsService.deleteSkill(newSkill.id)
      const afterDelete = skillsService.getSkillsByUserId('user-aditi-001')
      expect(afterDelete.some((s) => s.id === newSkill.id)).toBe(false)
    })
  })

  describe('3. Reciprocal Matching Engine', () => {
    it('calculates reciprocal barter matches and identifies complementary needs', () => {
      const matches = matchingService.getReciprocalMatchesForUser('user-aditi-001')
      expect(matches.length).toBeGreaterThan(0)

      // Rohan Verma should be the top reciprocal match because:
      // Aditi teaches React and wants UI/UX; Rohan teaches UI/UX and wants React!
      const topMatch = matches[0]
      expect(topMatch.student.full_name).toBe('Rohan Verma')
      expect(topMatch.match_score).toBeGreaterThanOrEqual(90)
      expect(topMatch.match_reasons.length).toBeGreaterThan(0)
    })
  })

  describe('4. Reciprocal Exchange Workflow', () => {
    it('creates a barter proposal and generates recipient notification', () => {
      const proposal = exchangeService.createProposal({
        recipientId: 'user-rohan-002',
        requestedSkillName: 'UI/UX Design Systems',
        offeredSkillName: 'React 19 & Next.js',
        preferredFormat: 'Campus In-Person',
        proposedDate: 'Saturday',
        proposedTime: '3 PM',
        message: 'Looking forward to swapping!'
      })

      expect(proposal.id).toBeDefined()
      expect(proposal.status).toBe('pending')

      const recipientNotifs = notificationService.getNotifications('user-rohan-002')
      expect(recipientNotifs.some((n) => n.related_id === proposal.id)).toBe(true)
    })

    it('allows recipient to accept request, creating exchange, session, and convo', () => {
      // Create request from Kabir to Rohan
      storage.setCurrentUserId('user-kabir-004')
      const req = exchangeService.createProposal({
        recipientId: 'user-rohan-002',
        requestedSkillName: 'UI/UX Design Systems',
        offeredSkillName: 'Blender 3D Modeling',
        preferredFormat: 'Google Meet',
        message: 'Hi Rohan!'
      })

      // Switch to Rohan and accept
      storage.setCurrentUserId('user-rohan-002')
      const result = exchangeService.acceptRequest(req.id)
      expect(result.request.status).toBe('accepted')
      expect(result.session).toBeDefined()
      expect(result.exchange).toBeDefined()

      // Kabir should receive an acceptance notification
      const kabirNotifs = notificationService.getNotifications('user-kabir-004')
      expect(kabirNotifs.some((n) => n.event_type === 'request_accepted')).toBe(true)
    })

    it('enforces that unauthorized students cannot accept others requests', () => {
      storage.setCurrentUserId('user-aditi-001')
      const req = exchangeService.createProposal({
        recipientId: 'user-rohan-002',
        requestedSkillName: 'UI/UX Design Systems',
        offeredSkillName: 'React 19',
        preferredFormat: 'In-Person',
        message: 'Hi'
      })

      // Switch to Kabir (unrelated party) and try to accept
      storage.setCurrentUserId('user-kabir-004')
      expect(() => exchangeService.acceptRequest(req.id)).toThrow(/Unauthorized/)
    })

    it('completing an exchange updates status, increments barter counts, and prompts reviews', () => {
      const sessions = storage.getSessions()
      const firstSession = sessions[0]

      const completed = exchangeService.completeExchange(firstSession.id)
      expect(completed.status).toBe('completed')

      const profiles = storage.getProfiles()
      const host = profiles.find((p) => p.id === firstSession.host_id)
      expect(host?.swaps_completed).toBeGreaterThan(0)
    })
  })

  describe('5. Messaging & Communication Service', () => {
    it('creates or retrieves conversation and delivers messages', () => {
      storage.setCurrentUserId('user-aditi-001')
      const convo = messageService.getOrCreateConversationWith('user-rohan-002')
      expect(convo.id).toBeDefined()

      const sent = messageService.sendMessage(convo.id, 'Hello Rohan from automated test!')
      expect(sent.content).toBe('Hello Rohan from automated test!')

      const history = messageService.getMessages(convo.id)
      expect(history.some((m) => m.content === 'Hello Rohan from automated test!')).toBe(true)
    })
  })

  describe('6. Reviews & Rating Service', () => {
    it('submits a 5-star peer review and updates recipient average rating', () => {
      storage.setCurrentUserId('user-rohan-002')
      const rev = reviewService.submitReview({
        exchangeId: 'exchange-test-01',
        recipientId: 'user-aditi-001',
        rating: 5,
        tags: ['Super Clear', 'Punctual'],
        comment: 'Remarkable tutoring session!'
      })

      expect(rev.id).toBeDefined()
      expect(rev.rating).toBe(5)

      const aditiReviews = reviewService.getReviewsForStudent('user-aditi-001')
      expect(aditiReviews.some((r) => r.comment === 'Remarkable tutoring session!')).toBe(true)
    })
  })
})
