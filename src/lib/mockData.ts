import { Profile, StudentSkill, SkillExchangeRequest, Session, Conversation, Message, Review, Notification, PortfolioItem } from '../types/database.types'

export const INITIAL_PROFILES: Profile[] = [
  {
    id: 'user-aditi-001',
    full_name: 'Aditi Rao',
    email: 'aditi.rao@dtu.ac.in',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    institution: 'Delhi Technological University (DTU)',
    campus_hub: 'North Campus',
    major: 'B.Tech Computer Science',
    academic_year: 'Year 3',
    term: 'Semester 6',
    bio: 'Passionate about frontend architecture, React 19, and scalable UI systems. Eager to level up my Figma design system & product prototyping skills.',
    preferred_format: 'Hybrid (In-Person & Remote)',
    availability: 'Weekday Evenings & Weekends',
    is_verified: true,
    is_onboarded: true,
    privacy_show_email: true,
    swaps_completed: 18,
    rating_avg: 4.95,
    rating_count: 14,
    created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'user-rohan-002',
    full_name: 'Rohan Verma',
    email: 'rohan.verma@dtu.ac.in',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    institution: 'Delhi Technological University (DTU)',
    campus_hub: 'Design Block',
    major: 'Interaction Design',
    academic_year: 'Year 4',
    term: 'Semester 8',
    bio: 'DTU UX Club Lead. 3+ years crafting design tokens, Figma component systems, and UX case studies. Looking to master React hooks & TypeScript state management.',
    preferred_format: 'Campus In-Person',
    availability: 'Tuesday & Thursday afternoons, Weekends',
    is_verified: true,
    is_onboarded: true,
    privacy_show_email: false,
    swaps_completed: 24,
    rating_avg: 4.95,
    rating_count: 18,
    created_at: new Date(Date.now() - 90 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'user-priya-003',
    full_name: 'Priya Sharma',
    email: 'priya.sharma@nsut.ac.in',
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
    institution: 'Netaji Subhas University of Technology (NSUT)',
    campus_hub: 'West Campus',
    major: 'Mathematics & Computing',
    academic_year: 'Year 3',
    term: 'Semester 5',
    bio: 'Data science enthusiast, PyTorch research assistant. Love explaining complex ML concepts simply. Looking to practice conversational German for master studies.',
    preferred_format: 'Google Meet / Remote',
    availability: 'Evenings after 6 PM',
    is_verified: true,
    is_onboarded: true,
    privacy_show_email: false,
    swaps_completed: 12,
    rating_avg: 4.88,
    rating_count: 10,
    created_at: new Date(Date.now() - 45 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'user-kabir-004',
    full_name: 'Kabir Mehta',
    email: 'kabir.mehta@iitd.ac.in',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    institution: 'Indian Institute of Technology Delhi (IITD)',
    campus_hub: 'Hauz Khas Campus',
    major: 'Mechanical & Automation',
    academic_year: 'Year 2',
    term: 'Semester 4',
    bio: '3D modeling fanatic in Blender & CAD. Freelance motion designer. In search of someone to teach Python algorithms and LeetCode interview prep.',
    preferred_format: 'Hybrid (In-Person & Remote)',
    availability: 'Saturday & Sunday all day',
    is_verified: true,
    is_onboarded: true,
    privacy_show_email: false,
    swaps_completed: 9,
    rating_avg: 4.80,
    rating_count: 8,
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'user-ananya-005',
    full_name: 'Ananya Sen',
    email: 'ananya.sen@iiitd.ac.in',
    avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300',
    institution: 'Indraprastha Institute of Information Technology (IIITD)',
    campus_hub: 'Okhla Campus',
    major: 'Computer Science & Social Sciences',
    academic_year: 'Year 4',
    term: 'Semester 7',
    bio: 'National debate finalist, case competition mentor. Can help polish your pitch decks, resume, and public speaking. Seeking React & frontend web tutoring.',
    preferred_format: 'Google Meet / Remote',
    availability: 'Mon/Wed/Fri 5 PM - 8 PM',
    is_verified: true,
    is_onboarded: true,
    privacy_show_email: false,
    swaps_completed: 31,
    rating_avg: 5.00,
    rating_count: 22,
    created_at: new Date(Date.now() - 120 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  }
]

export const INITIAL_STUDENT_SKILLS: StudentSkill[] = [
  // Aditi (Current user)
  {
    id: 'skill-aditi-t1',
    user_id: 'user-aditi-001',
    skill_name: 'React 19 & Next.js',
    category: 'Programming & Dev',
    skill_type: 'teach',
    proficiency: 'Advanced',
    description: 'Custom React hooks, state management with Zustand/Redux, and component styling with Tailwind.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-aditi-t2',
    user_id: 'user-aditi-001',
    skill_name: 'Python & FastApi',
    category: 'Programming & Dev',
    skill_type: 'teach',
    proficiency: 'Intermediate',
    description: 'RESTful API building, async endpoints, Pydantic validation, and SQLite/PostgreSQL integration.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-aditi-l1',
    user_id: 'user-aditi-001',
    skill_name: 'UI/UX Design Systems',
    category: 'UI/UX Design',
    skill_type: 'learn',
    proficiency: 'Intermediate',
    description: 'Looking to master auto-layout 5.0, variables, design tokens, and user journey wireframing.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-aditi-l2',
    user_id: 'user-aditi-001',
    skill_name: 'Figma Prototyping',
    category: 'UI/UX Design',
    skill_type: 'learn',
    proficiency: 'Beginner Friendly',
    description: 'Interactive smart animate transitions and clickable mobile app demos.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },

  // Rohan
  {
    id: 'skill-rohan-t1',
    user_id: 'user-rohan-002',
    skill_name: 'UI/UX Design Systems',
    category: 'UI/UX Design',
    skill_type: 'teach',
    proficiency: 'Portfolio Ready',
    description: 'Comprehensive design tokens, scalable typography hierarchies, and mobile micro-interactions in Figma.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-rohan-t2',
    user_id: 'user-rohan-002',
    skill_name: 'Figma Prototyping',
    category: 'UI/UX Design',
    skill_type: 'teach',
    proficiency: 'Advanced',
    description: 'Component variants, interactive states, and responsive breakpoint setups.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-rohan-l1',
    user_id: 'user-rohan-002',
    skill_name: 'React 19 & Next.js',
    category: 'Programming & Dev',
    skill_type: 'learn',
    proficiency: 'Beginner Friendly',
    description: 'Wants to turn Figma designs into real functional React components.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },

  // Priya
  {
    id: 'skill-priya-t1',
    user_id: 'user-priya-003',
    skill_name: 'Machine Learning & PyTorch',
    category: 'Data Science & AI',
    skill_type: 'teach',
    proficiency: 'Advanced',
    description: 'CNNs, Transformers, model evaluation, and Hugging Face pipelines.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-priya-l1',
    user_id: 'user-priya-003',
    skill_name: 'German for Engineers (A2-B1)',
    category: 'Languages',
    skill_type: 'learn',
    proficiency: 'Beginner Friendly',
    description: 'Targeting Goethe B1 certification for university exchange semester.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },

  // Kabir
  {
    id: 'skill-kabir-t1',
    user_id: 'user-kabir-004',
    skill_name: 'Blender 3D Modeling',
    category: 'Video & Motion',
    skill_type: 'teach',
    proficiency: 'Advanced',
    description: 'Hard-surface modeling, procedural shading, lighting, and camera tracking.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-kabir-l1',
    user_id: 'user-kabir-004',
    skill_name: 'Python & FastApi',
    category: 'Programming & Dev',
    skill_type: 'learn',
    proficiency: 'Beginner Friendly',
    description: 'Want to automate 3D render pipelines with Python scripts.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },

  // Ananya
  {
    id: 'skill-ananya-t1',
    user_id: 'user-ananya-005',
    skill_name: 'Public Speaking & Pitch Decks',
    category: 'Business & Public Speaking',
    skill_type: 'teach',
    proficiency: 'Portfolio Ready',
    description: 'Hackathon pitch decks, vocal pacing, non-verbal delivery, and slide structuring.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'skill-ananya-l1',
    user_id: 'user-ananya-005',
    skill_name: 'React 19 & Next.js',
    category: 'Programming & Dev',
    skill_type: 'learn',
    proficiency: 'Intermediate',
    description: 'Building interactive portfolios and landing pages for campus projects.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export const INITIAL_REQUESTS: SkillExchangeRequest[] = [
  {
    id: 'req-001',
    requester_id: 'user-ananya-005',
    recipient_id: 'user-aditi-001',
    requested_skill_name: 'React 19 & Next.js',
    offered_skill_name: 'Public Speaking & Pitch Decks',
    preferred_format: 'Google Meet / Remote',
    proposed_date: 'Tomorrow, Oct 24',
    proposed_time: '6:00 PM - 7:00 PM',
    message: 'Hey Aditi! I saw your React profile. I have our campus case competition finals next week and would love to trade 45 mins of slide deck review for React debugging tips!',
    status: 'pending',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'req-002',
    requester_id: 'user-aditi-001',
    recipient_id: 'user-rohan-002',
    requested_skill_name: 'UI/UX Design Systems',
    offered_skill_name: 'React 19 & Next.js',
    preferred_format: 'Campus In-Person',
    proposed_date: 'Friday, Oct 25',
    proposed_time: '4:30 PM - 5:30 PM',
    message: 'Hi Rohan! Would love to walk through your Figma component library in exchange for setting up your React dev environment with Tailwind.',
    status: 'accepted',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString()
  }
]

export const INITIAL_SESSIONS: Session[] = [
  {
    id: 'session-001',
    exchange_id: 'exchange-001',
    title: 'Reciprocal Swap: React Hooks ↔ Figma Design Systems',
    host_id: 'user-rohan-002',
    participant_id: 'user-aditi-001',
    scheduled_at: new Date(Date.now() + 86400000 * 2).toISOString(), // 2 days ahead
    duration_minutes: 60,
    format: 'Campus In-Person',
    location_or_url: 'DTU Central Library — Study Pod 4B',
    agenda: '30m Aditi teaches React hooks & state; 30m Rohan walks through Figma token architecture.',
    status: 'confirmed',
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'session-002',
    exchange_id: 'exchange-002',
    title: 'FastAPI REST Setup & Blender Automation Intro',
    host_id: 'user-aditi-001',
    participant_id: 'user-kabir-004',
    scheduled_at: new Date(Date.now() + 86400000 * 4).toISOString(),
    duration_minutes: 60,
    format: 'Google Meet',
    location_or_url: 'https://meet.google.com/dtu-swap-kb7',
    agenda: 'Kickoff Python backend scripting for 3D render automation.',
    status: 'confirmed',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
  }
]

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-001',
    participant_one: 'user-aditi-001',
    participant_two: 'user-rohan-002',
    last_message_at: new Date(Date.now() - 1800000).toISOString(),
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    last_message: 'Awesome, see you at Study Pod 4B on Friday!',
    unread_count: 0
  },
  {
    id: 'conv-002',
    participant_one: 'user-aditi-001',
    participant_two: 'user-ananya-005',
    last_message_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
    last_message: 'Hey Aditi, looking forward to your reply regarding our swap!',
    unread_count: 1
  }
]

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-001',
    conversation_id: 'conv-001',
    sender_id: 'user-aditi-001',
    content: 'Hi Rohan! Excited for our session. I prepared our starter repository with React 19 and Tailwind CSS.',
    is_read: true,
    created_at: new Date(Date.now() - 3600000 * 3).toISOString()
  },
  {
    id: 'msg-002',
    conversation_id: 'conv-001',
    sender_id: 'user-rohan-002',
    content: 'That is great! I exported our Figma design tokens as a JSON palette so we can import them directly.',
    is_read: true,
    created_at: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'msg-003',
    conversation_id: 'conv-001',
    sender_id: 'user-rohan-002',
    content: 'Awesome, see you at Study Pod 4B on Friday!',
    is_read: true,
    created_at: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: 'msg-004',
    conversation_id: 'conv-002',
    sender_id: 'user-ananya-005',
    content: 'Hey Aditi, looking forward to your reply regarding our swap proposal!',
    is_read: false,
    created_at: new Date(Date.now() - 3600000 * 2).toISOString()
  }
]

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-001',
    recipient_id: 'user-aditi-001',
    title: 'New Reciprocal Swap Request',
    message: 'Ananya Sen requested to learn React 19 and offered Public Speaking in return.',
    event_type: 'swap_request',
    related_id: 'req-001',
    is_read: false,
    created_at: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'notif-002',
    recipient_id: 'user-aditi-001',
    title: 'Session Confirmed',
    message: 'Rohan Verma confirmed your 1:1 session for Friday at DTU Central Library.',
    event_type: 'session_scheduled',
    related_id: 'session-001',
    is_read: false,
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'notif-003',
    recipient_id: 'user-aditi-001',
    title: 'New 5-Star Peer Review',
    message: 'Vikram Patel left a review: "Brilliant React tutor, made state hooks crystal clear!"',
    event_type: 'review_received',
    related_id: 'rev-001',
    is_read: true,
    created_at: new Date(Date.now() - 86400000 * 4).toISOString()
  }
]

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-001',
    exchange_id: 'exchange-past-01',
    reviewer_id: 'user-rohan-002',
    recipient_id: 'user-aditi-001',
    rating: 5,
    tags: ['Super Clear', 'Punctual', 'Code Master', '100% Reciprocal'],
    comment: 'Aditi was incredible! She broke down complex React custom hooks into simple mental models in just 45 minutes.',
    created_at: new Date(Date.now() - 86400000 * 10).toISOString()
  },
  {
    id: 'rev-002',
    exchange_id: 'exchange-past-02',
    reviewer_id: 'user-priya-003',
    recipient_id: 'user-aditi-001',
    rating: 5,
    tags: ['Patient Mentor', 'Campus Hero', 'Practical Examples'],
    comment: 'Helped me debug our ML data visualization dashboard. Definitely swapping skills again!',
    created_at: new Date(Date.now() - 86400000 * 20).toISOString()
  }
]

export const INITIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-001',
    user_id: 'user-aditi-001',
    title: 'Campus Notes Sync Engine',
    description: 'Full-stack collaborative markdown notes editor with real-time peer syncing, built in React and TypeScript.',
    category: 'Programming & Dev',
    url: 'https://github.com/aditi/campus-notes',
    image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
    is_public: true,
    created_at: new Date(Date.now() - 86400000 * 15).toISOString()
  },
  {
    id: 'port-002',
    user_id: 'user-aditi-001',
    title: 'University Hackathon 1st Runner Up',
    description: 'Developed an automated attendance verification PWA for university lecture halls.',
    category: 'Programming & Dev',
    url: 'https://devpost.com/software/dtu-attend',
    image_url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600',
    is_public: true,
    created_at: new Date(Date.now() - 86400000 * 35).toISOString()
  }
]
