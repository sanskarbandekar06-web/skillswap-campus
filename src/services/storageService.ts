import {
  Profile,
  StudentSkill,
  SkillExchangeRequest,
  Session,
  Conversation,
  Message,
  Review,
  Notification,
  PortfolioItem
} from '../types/database.types'
import {
  INITIAL_PROFILES,
  INITIAL_STUDENT_SKILLS,
  INITIAL_REQUESTS,
  INITIAL_SESSIONS,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_REVIEWS,
  INITIAL_PORTFOLIO_ITEMS
} from '../lib/mockData'

const KEYS = {
  CURRENT_USER_ID: 'skillswap_current_user_id',
  PROFILES: 'skillswap_profiles',
  SKILLS: 'skillswap_student_skills',
  REQUESTS: 'skillswap_requests',
  SESSIONS: 'skillswap_sessions',
  CONVERSATIONS: 'skillswap_conversations',
  MESSAGES: 'skillswap_messages',
  NOTIFICATIONS: 'skillswap_notifications',
  REVIEWS: 'skillswap_reviews',
  PORTFOLIO: 'skillswap_portfolio',
  SAVED_SKILLS: 'skillswap_saved_skills'
}

const memoryStorage: Record<string, string> = {}

function getStored<T>(key: string, defaultVal: T): T {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : memoryStorage[key]
    if (!raw) {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(defaultVal))
      } else {
        memoryStorage[key] = JSON.stringify(defaultVal)
      }
      return defaultVal
    }
    return JSON.parse(raw) as T
  } catch {
    return defaultVal
  }
}

function setStored<T>(key: string, val: T): void {
  try {
    const serialized = JSON.stringify(val)
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, serialized)
    } else {
      memoryStorage[key] = serialized
    }
  } catch (e) {
    console.error('Failed to save storage:', e)
  }
}

export const storage = {
  getCurrentUserId(): string {
    return getStored<string>(KEYS.CURRENT_USER_ID, 'user-aditi-001')
  },
  setCurrentUserId(id: string): void {
    setStored(KEYS.CURRENT_USER_ID, id)
  },

  getProfiles(): Profile[] {
    return getStored<Profile[]>(KEYS.PROFILES, INITIAL_PROFILES)
  },
  saveProfiles(data: Profile[]): void {
    setStored(KEYS.PROFILES, data)
  },

  getSkills(): StudentSkill[] {
    return getStored<StudentSkill[]>(KEYS.SKILLS, INITIAL_STUDENT_SKILLS)
  },
  saveSkills(data: StudentSkill[]): void {
    setStored(KEYS.SKILLS, data)
  },

  getRequests(): SkillExchangeRequest[] {
    return getStored<SkillExchangeRequest[]>(KEYS.REQUESTS, INITIAL_REQUESTS)
  },
  saveRequests(data: SkillExchangeRequest[]): void {
    setStored(KEYS.REQUESTS, data)
  },

  getSessions(): Session[] {
    return getStored<Session[]>(KEYS.SESSIONS, INITIAL_SESSIONS)
  },
  saveSessions(data: Session[]): void {
    setStored(KEYS.SESSIONS, data)
  },

  getConversations(): Conversation[] {
    return getStored<Conversation[]>(KEYS.CONVERSATIONS, INITIAL_CONVERSATIONS)
  },
  saveConversations(data: Conversation[]): void {
    setStored(KEYS.CONVERSATIONS, data)
  },

  getMessages(): Message[] {
    return getStored<Message[]>(KEYS.MESSAGES, INITIAL_MESSAGES)
  },
  saveMessages(data: Message[]): void {
    setStored(KEYS.MESSAGES, data)
  },

  getNotifications(): Notification[] {
    return getStored<Notification[]>(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
  },
  saveNotifications(data: Notification[]): void {
    setStored(KEYS.NOTIFICATIONS, data)
  },

  getReviews(): Review[] {
    return getStored<Review[]>(KEYS.REVIEWS, INITIAL_REVIEWS)
  },
  saveReviews(data: Review[]): void {
    setStored(KEYS.REVIEWS, data)
  },

  getPortfolio(): PortfolioItem[] {
    return getStored<PortfolioItem[]>(KEYS.PORTFOLIO, INITIAL_PORTFOLIO_ITEMS)
  },
  savePortfolio(data: PortfolioItem[]): void {
    setStored(KEYS.PORTFOLIO, data)
  },

  getSavedSkillIds(): string[] {
    return getStored<string[]>(KEYS.SAVED_SKILLS, ['user-rohan-002'])
  },
  saveSavedSkillIds(ids: string[]): void {
    setStored(KEYS.SAVED_SKILLS, ids)
  },

  resetToDefault(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.clear()
    }
    for (const key of Object.keys(memoryStorage)) {
      delete memoryStorage[key]
    }
    this.saveProfiles(INITIAL_PROFILES)
    this.saveSkills(INITIAL_STUDENT_SKILLS)
    this.saveRequests(INITIAL_REQUESTS)
    this.saveSessions(INITIAL_SESSIONS)
    this.saveConversations(INITIAL_CONVERSATIONS)
    this.saveMessages(INITIAL_MESSAGES)
    this.saveNotifications(INITIAL_NOTIFICATIONS)
    this.saveReviews(INITIAL_REVIEWS)
    this.savePortfolio(INITIAL_PORTFOLIO_ITEMS)
    this.setCurrentUserId('user-aditi-001')
  }
}
