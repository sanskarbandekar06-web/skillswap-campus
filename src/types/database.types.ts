export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Profile {
  id: string
  full_name: string
  email?: string
  avatar_url?: string
  institution: string
  campus_hub?: string
  major: string
  academic_year: string
  term?: string
  bio?: string
  preferred_format: 'Campus In-Person' | 'Google Meet / Remote' | 'Hybrid (In-Person & Remote)'
  availability: string
  is_verified: boolean
  is_onboarded: boolean
  privacy_show_email?: boolean
  swaps_completed: number
  rating_avg: number
  rating_count: number
  created_at: string
  updated_at: string
}

export interface SkillTaxonomy {
  id: string
  name: string
  category: string
  icon?: string
  description?: string
  created_at: string
}

export interface StudentSkill {
  id: string
  user_id: string
  skill_id?: string
  skill_name: string
  category: string
  skill_type: 'teach' | 'learn'
  proficiency: 'Beginner Friendly' | 'Intermediate' | 'Advanced' | 'Portfolio Ready'
  description?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export type ExchangeRequestStatus = 'pending' | 'accepted' | 'declined' | 'withdrawn' | 'cancelled' | 'completed'

export interface SkillExchangeRequest {
  id: string
  requester_id: string
  recipient_id: string
  requested_skill_id?: string
  requested_skill_name: string
  offered_skill_id?: string
  offered_skill_name: string
  preferred_format: string
  proposed_date?: string
  proposed_time?: string
  message?: string
  status: ExchangeRequestStatus
  created_at: string
  updated_at: string
  // Join helpers
  requester?: Profile
  recipient?: Profile
}

export type ExchangeStatus = 'in_progress' | 'scheduled' | 'completed' | 'cancelled'

export interface Exchange {
  id: string
  request_id?: string
  student_a_id: string
  student_b_id: string
  student_a_teaches: string
  student_b_teaches: string
  status: ExchangeStatus
  duration_minutes: number
  completed_at?: string
  created_at: string
  // Join helpers
  partner?: Profile
  student_a?: Profile
  student_b?: Profile
}

export type SessionStatus = 'scheduled' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled'

export interface Session {
  id: string
  exchange_id: string
  title: string
  host_id: string
  participant_id: string
  scheduled_at: string
  duration_minutes: number
  format: 'Campus In-Person' | 'Google Meet' | 'Hybrid'
  location_or_url?: string
  agenda?: string
  status: SessionStatus
  created_at: string
  // Join helpers
  partner?: Profile
}

export interface Conversation {
  id: string
  exchange_id?: string
  participant_one: string
  participant_two: string
  last_message_at: string
  created_at: string
  partner?: Profile
  unread_count?: number
  last_message?: string
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  is_read: boolean
  created_at: string
  sender?: Profile
}

export interface Review {
  id: string
  exchange_id: string
  reviewer_id: string
  recipient_id: string
  rating: number
  tags: string[]
  comment?: string
  created_at: string
  reviewer?: Profile
}

export type NotificationType =
  | 'swap_request'
  | 'request_accepted'
  | 'request_declined'
  | 'session_scheduled'
  | 'new_message'
  | 'review_received'
  | 'system'

export interface Notification {
  id: string
  recipient_id: string
  title: string
  message: string
  event_type: NotificationType
  related_id?: string
  is_read: boolean
  created_at: string
}

export interface PortfolioItem {
  id: string
  user_id: string
  title: string
  description?: string
  category?: string
  url?: string
  image_url?: string
  is_public: boolean
  created_at: string
}

export interface ReciprocalMatch {
  student: Profile
  match_score: number
  match_reasons: string[]
  skills_offered: StudentSkill[]
  skills_wanted: StudentSkill[]
  teaching_match?: string
  learning_match?: string
}
