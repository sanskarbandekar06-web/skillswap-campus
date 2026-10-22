# SkillSwap Campus 🎓
> *Learn Something New. Teach What You Know.*

**SkillSwap Campus** is a full-stack, peer-to-peer reciprocal knowledge and skill exchange platform engineered exclusively for college and university students. The platform enables verified students to trade practical crafts—from React architecture and UI/UX design to Python algorithms, 3D modeling, and conversational languages—in direct 1-on-1 barters with zero fees and zero currency.

---

## 🚀 Key Highlights & Product Features

### 1. Peer-to-Peer Reciprocal Barter Model
- **100% Currency-Free**: Direct two-way knowledge exchange (Student A teaches Student B what they offer; Student B teaches Student A what they seek).
- **Split Session Structure**: Built-in 60-minute framework (e.g., 30 minutes teaching, 30 minutes learning).

### 2. Verified Student Onboarding & Profiles
- Multi-step onboarding collecting university, campus hub, major, academic year, bio, format, and availability.
- Clear distinction between **"Skills I Can Teach"** (offered) and **"Skills I Want to Learn"** (goals).
- Verified campus student badges and campus trust scores.

### 3. Reciprocal Skill Matching Engine
- Transparent rule-based algorithmic matching based on complementary teaching/learning interests, format compatibility, and campus affinity.
- Clear match breakdown explanations (*"Why this match?"*) with compatibility scores (65%–99%).

### 4. Omnisearch & Multi-Filter Matrix
- Real-time search across topics, software, skill titles, and student names.
- Filters by Campus Hub, Category taxonomy, Proficiency level, Format (Campus In-Person, Google Meet / Remote, Hybrid), and Sorting.

### 5. Complete Exchange Lifecycle Management
- **Propose Swap**: 4-step modal selecting requested skill, reciprocal offered skill, format, date/time, and note.
- **Request States**: `pending` → `accepted` / `declined` / `withdrawn` / `completed`.
- **Authorization Guardrails**: Only eligible recipients can accept or decline requests; only requesters can withdraw.

### 6. Interactive Calendar & 1:1 Session Scheduling
- Interactive monthly calendar grid highlighting dates with booked learning swaps.
- Daily timeline agenda with meeting links (Google Meet) or campus locations (e.g., DTU Central Library Study Pod 4B).
- Rescheduling, cancellation, and session completion workflows.

### 7. Private In-App Messaging
- Conversation threads scoped strictly to exchange participants.
- Instant reactive delivery, unread badge counters, and direct meeting shortcuts.

### 8. Post-Exchange Reviews & Campus Portfolio
- 5-star ratings, peer endorsement tags (*"Super Clear"*, *"Punctual"*, *"Code Master"*), and written feedback.
- Student portfolio showcasing projects, verified credentials, and logged exchange hours.

### 9. Freemium Transparency
- Honest Free Campus Student Tier (unlimited 1:1 swaps, calendar, portfolio).
- Clearly demarcated proposed Campus Pro features without deceptive payment charges.

---

## 🛠️ Technology Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 + TypeScript | Type safety, component reusability, and maintainability |
| **Build Tooling** | Vite 6 | Lightning-fast HMR and optimized production bundling |
| **Styling & Design** | Tailwind CSS v3 | Exact fidelity with Stitch design tokens and *Plus Jakarta Sans* |
| **Iconography** | Google Material Symbols & Lucide | Authentic campus UI aesthetic from Stitch exports |
| **Database & Auth** | Supabase (PostgreSQL 15) | Relational integrity, Row Level Security (RLS), Supabase Auth |
| **Testing** | Vitest | High-speed unit & integration test runner |
| **State & Storage** | LocalStorage + Cloud Supabase | Seamless zero-config local testing with cloud sync |

---

## 📂 Project Architecture

```
Skillswap Campus/
├── supabase/
│   └── migrations/
│       ├── 20261023000001_initial_schema.sql    # Tables, constraints, foreign keys & RLS policies
│       └── 20261023000002_seed_data.sql         # Skill taxonomy & verified student seed data
├── src/
│   ├── types/
│   │   └── database.types.ts                    # TypeScript schema definitions
│   ├── lib/
│   │   ├── supabase.ts                          # Centralized Supabase client & mode detector
│   │   └── mockData.ts                          # Stitch-aligned student seed personas
│   ├── services/
│   │   ├── storageService.ts                    # LocalStorage / Node in-memory data coordinator
│   │   ├── authService.ts                       # Supabase Auth, sign in, sign up, persona switcher
│   │   ├── skillsService.ts                     # Search, multi-criteria filters, and skill CRUD
│   │   ├── matchingService.ts                   # Rule-based reciprocal matching algorithm
│   │   ├── exchangeService.ts                   # 5-stage barter request workflow & transitions
│   │   ├── sessionService.ts                    # 1:1 session booking & rescheduling
│   │   ├── messageService.ts                    # Exchange chat threads & unread counters
│   │   ├── notificationService.ts               # In-app alerts feed
│   │   ├── reviewService.ts                     # 5-star peer feedback & rating calculations
│   │   └── portfolioService.ts                  # Student portfolio project showcases
│   ├── context/
│   │   ├── AuthContext.tsx                      # User session, profile state, persona switching
│   │   └── NotificationContext.tsx              # Alerts & toasts
│   ├── components/
│   │   ├── common/                              # Navbar, Sidebar, Header, Toast
│   │   ├── auth/                                # AuthModal, OnboardingModal
│   │   ├── dashboard/                           # WelcomeBanner, BentoMetricCards, Matches, Sessions
│   │   ├── explore/                             # FilterBar, StudentSkillCard, ProposeSwapModal
│   │   ├── calendar/                            # InteractiveCalendar
│   │   ├── exchanges/                           # ScheduleSessionModal
│   │   ├── reviews/                             # ReviewModal
│   │   ├── profile/                             # StudentProfileModal
│   │   ├── membership/                          # MembershipModal
│   │   └── skills/                              # CreateSkillModal
│   ├── pages/
│   │   ├── LandingPage.tsx                      # Stitch Landing Page reproduction
│   │   ├── DashboardPage.tsx                    # Stitch Student Dashboard reproduction
│   │   ├── ExploreSkillsPage.tsx                # Stitch Explore Skills reproduction
│   │   ├── ExchangesCalendarPage.tsx            # Stitch Exchanges & Calendar reproduction
│   │   ├── MessagesPage.tsx                     # Peer chat interface
│   │   ├── MySkillsPage.tsx                     # Student listings & wishlist CRUD
│   │   ├── PortfolioPage.tsx                    # Verified credentials & projects
│   │   └── SettingsPage.tsx                     # Profile & campus preferences
│   ├── App.tsx                                  # Client-side routing & route protection
│   ├── index.css                                # Tailwind directives & typography
│   └── main.tsx
├── stitch_skillswap_campus_ui_ux_design/        # Preserved Google Stitch UI/UX design exports
├── .env.example                                 # Environment variable template
├── package.json
├── tailwind.config.js                           # Design tokens, custom palette, font families
├── tsconfig.json
└── vite.config.ts
```

---

## ⚙️ Prerequisites & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher (v24.x supported)
- **npm**: v9.0.0 or higher
- **Git**

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/skillswap-campus.git
   cd skillswap-campus
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   *Note: If no Supabase credentials are provided, SkillSwap Campus automatically runs in local development mode with pre-seeded campus personas (Aditi, Rohan, Priya, Kabir, Ananya) so all flows are instantly testable!*

---

## 🗄️ Supabase Database Configuration & Migrations

If connecting to a live Supabase project:

1. Create a new project at [supabase.com](https://supabase.com).
2. Retrieve your **Project URL** and **Anon Public Key** from `Project Settings > API`.
3. Add them to your `.env` file:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-actual-anon-key
   ```
4. Apply the SQL migrations in ordered sequence via the Supabase SQL Editor:
   - Run `supabase/migrations/20261023000001_initial_schema.sql` (Creates tables, indexes, constraints, and Row Level Security policies).
   - Run `supabase/migrations/20261023000002_seed_data.sql` (Inserts initial taxonomy and verified campus records).

### Row Level Security (RLS) Policy Summary
- **`profiles`**: Public profiles readable by authenticated peers; updates restricted strictly to `auth.uid() = id`.
- **`student_skills`**: Viewable by all students; CRUD restricted to listing owner (`auth.uid() = user_id`).
- **`skill_exchange_requests`**: Viewable and mutable only by the requester and recipient.
- **`exchanges` & `sessions`**: Accessible only by participating students (`student_a_id` or `student_b_id`).
- **`messages`**: Viewable and insertable only by verified conversation participants.
- **`reviews`**: Publicly readable for trust; insertable only by verified exchange participants.

---

## 🧪 Testing Commands

Run the automated test suite with Vitest:
```bash
npm run test
```

Run TypeScript compilation check:
```bash
npm run lint
```

Build production distribution:
```bash
npm run build
```

Run local development server:
```bash
npm run dev
```

---

## 👥 Student Personas for Multi-User Testing

The application includes an integrated **Persona Switcher** in the top navigation header:
- **Aditi Rao** (DTU • B.Tech Computer Science '26): Teaches React 19 & Python; wants UI/UX Design Systems & Figma.
- **Rohan Verma** (DTU • Interaction Design '25): Teaches UI/UX Design Systems & Figma; wants React 19 & Tailwind.
- **Priya Sharma** (NSUT • Mathematics & Computing '26): Teaches Machine Learning & PyTorch; wants German.
- **Kabir Mehta** (IITD • Mechanical & Automation '27): Teaches Blender 3D; wants Python scripting.
- **Ananya Sen** (IIITD • CS & Social Sciences '25): Teaches Public Speaking & Pitch Decks; wants React 19.

*Use the top header profile dropdown to switch between Aditi and Rohan to send, receive, accept, and schedule reciprocal barter swaps in real time.*

---

## 📄 License
This project is licensed under the MIT License for academic and educational knowledge sharing.
