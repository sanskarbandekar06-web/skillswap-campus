import React from 'react'
import { Navbar } from '../components/common/Navbar'

interface LandingPageProps {
  onNavigate: (path: string) => void
  onOpenAuth: (mode?: 'signin' | 'signup') => void
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onOpenAuth }) => {
  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar onNavigate={onNavigate} onOpenAuth={onOpenAuth} />

      <main className="w-full pt-16 bg-surface">
        <div className="flex flex-col w-full">
          {/* =========================================================================
              HERO SECTION WITH ATMOSPHERIC AMBIENT GLOW
             ========================================================================= */}
          <section className="relative w-full overflow-hidden bg-surface pt-8 pb-20 px-6 lg:px-12">
            {/* Atmospheric Ambient Glow Blobs */}
            <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-primary-fixed-dim/35 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute top-48 right-[-100px] w-96 h-96 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute top-96 left-[-120px] w-80 h-80 bg-surface-container-high/60 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center z-10">
              {/* Collegiate Badge Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest shadow-sm mb-6 border border-outline-variant/30">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="font-label-sm text-xs text-secondary tracking-wide uppercase font-bold">
                  University P2P Knowledge Network
                </span>
                <span className="text-outline-variant font-medium">|</span>
                <span className="font-label-sm text-xs text-on-surface-variant font-semibold">
                  Fall 2026 Semester Hubs Active
                </span>
              </div>

              {/* Main Heading with Editorial Contrast */}
              <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl text-on-surface max-w-4xl tracking-tight font-extrabold leading-tight">
                Learn Something New. <br className="hidden sm:inline" />
                <span className="text-primary-container">Teach What You Know.</span>
              </h1>

              <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl mt-5 mb-8 leading-relaxed">
                Discover students who share your interests, exchange practical skills, and build real-world experience — one learning session at a time with zero paywalls.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center gap-2 bg-primary-container text-on-primary font-semibold text-base px-7 py-3.5 rounded-xl hover:bg-primary transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span>Start Swapping for Free</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="inline-flex items-center gap-2 bg-surface-container-lowest text-on-surface font-semibold text-base px-6 py-3.5 rounded-xl hover:bg-surface-container-low transition-all duration-200 shadow-sm border border-outline-variant/30"
                >
                  <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    explore
                  </span>
                  <span>Explore 240+ Skills</span>
                </button>
              </div>

              {/* INTERACTIVE RECIPROCAL MATCH PREVIEW BOX */}
              <div className="w-full max-w-4xl bg-surface-container-lowest rounded-2xl shadow-xl p-6 sm:p-8 text-left transition-all border border-outline-variant/30">
                {/* Mockup Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 bg-surface-container-low/70 px-4 py-3 rounded-xl border border-outline-variant/20">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-error"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                    <span className="w-3 h-3 rounded-full bg-secondary"></span>
                    <span className="font-label-md text-xs text-on-surface-variant font-semibold ml-2">
                      Live Match Preview • Campus Engine v2.4
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-secondary-container/30 text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      sync_alt
                    </span>
                    <span>100% Reciprocal Match • 0 ₹ Fees • 1:1 Peer Session</span>
                  </div>
                </div>

                {/* Student Dual Exchange Layout */}
                <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
                  {/* Student 1 Card */}
                  <div className="md:col-span-5 bg-surface-container-low rounded-xl p-5 shadow-sm border border-outline-variant/20">
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                          alt="Aditi Rao"
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-container/20"
                        />
                        <span className="absolute -bottom-1 -right-1 bg-primary-container text-on-primary rounded-full p-0.5">
                          <span className="material-symbols-outlined text-xs block">verified</span>
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h2 className="text-base font-bold text-on-surface">Aditi Rao</h2>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed">
                            CS '26
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant">North Campus • 18 Swaps Completed</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">bolt</span> Can Teach
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-semibold">
                            React 19
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-semibold">
                            Frontend Architecture
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">school</span> Wants to Learn
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                            UI/UX Design Systems
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                            Figma Prototyping
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Reciprocal Center Hub */}
                  <div className="md:col-span-1 flex flex-col items-center justify-center py-2 md:py-0">
                    <div
                      onClick={() => onNavigate('explore')}
                      className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-lg transform hover:rotate-180 transition-transform duration-500 cursor-pointer"
                      title="Direct Two-Way Skill Match Found"
                    >
                      <span className="material-symbols-outlined text-2xl">swap_horiz</span>
                    </div>
                    <span className="text-[10px] text-primary font-extrabold mt-2 hidden md:block">
                      SWAP
                    </span>
                  </div>

                  {/* Student 2 Card */}
                  <div className="md:col-span-5 bg-surface-container-low rounded-xl p-5 shadow-sm border border-outline-variant/20">
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
                          alt="Rohan Verma"
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-container/20"
                        />
                        <span className="absolute -bottom-1 -right-1 bg-secondary text-on-secondary rounded-full p-0.5">
                          <span className="material-symbols-outlined text-xs block">verified</span>
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h2 className="text-base font-bold text-on-surface">Rohan Verma</h2>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant">
                            Design '25
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant">Design Block • 24 Swaps Completed</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">bolt</span> Can Teach
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-semibold">
                            UI/UX Design Systems
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-semibold">
                            Figma Prototyping
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">school</span> Wants to Learn
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                            React 19
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                            Tailwind CSS
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              HOW IT WORKS SECTION
             ========================================================================= */}
          <section id="how-it-works" className="py-20 px-6 lg:px-12 bg-surface-container-lowest border-y border-outline-variant/20">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">
                  Three Simple Steps
                </span>
                <h2 className="font-display-lg text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
                  How Skill Bartering Works on Campus
                </h2>
                <p className="text-sm text-on-surface-variant mt-3">
                  No currency. No tutoring subscriptions. Just verified students trading crafts 1-on-1.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <div className="p-6 rounded-2xl bg-surface-container-low/60 border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center font-extrabold text-xl mb-5 shadow-sm">
                      1
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">List Skills & Goals</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Declare the practical topics you can teach (like Python, Figma, or Audio production) and list what you want to master in return.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-6 rounded-2xl bg-surface-container-low/60 border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-extrabold text-xl mb-5 shadow-sm">
                      2
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">Match Reciprocally</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Our rule-based engine surfaces peers whose teaching offers match your wishlist, and whose goals match your skills.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-6 rounded-2xl bg-surface-container-low/60 border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-extrabold text-xl mb-5 shadow-sm">
                      3
                    </div>
                    <h3 className="text-lg font-bold text-on-surface mb-2">Meet & Build Credit</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Connect in the campus library or on Google Meet. Complete the session, exchange peer reviews, and build verified campus credit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              COMMUNITY & STATS SECTION
             ========================================================================= */}
          <section id="community" className="py-20 px-6 lg:px-12 bg-surface">
            <div className="max-w-7xl mx-auto">
              <div className="p-8 sm:p-12 rounded-3xl bg-surface-container-lowest shadow-xl border border-outline-variant/30 text-center relative overflow-hidden">
                <div className="relative z-10 max-w-3xl mx-auto">
                  <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                    Join 1,200+ Verified Students
                  </span>
                  <h2 className="font-display-lg text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight mb-4">
                    Ready to learn something new today?
                  </h2>
                  <p className="text-sm text-on-surface-variant mb-8 leading-relaxed">
                    Start swapping skills with peers in computer science, design, languages, and multimedia without spending a single rupee.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="inline-flex items-center gap-2 bg-primary-container text-on-primary font-bold text-base px-8 py-4 rounded-xl hover:bg-primary transition-all shadow-md hover:shadow-xl"
                  >
                    <span>Get Started Free</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              FOOTER
             ========================================================================= */}
          <footer id="about" className="py-12 px-6 lg:px-12 bg-surface-container-low border-t border-outline-variant/30 text-on-surface-variant">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-primary-container text-on-primary flex items-center justify-center font-bold text-sm shadow-sm">
                  S
                </div>
                <span className="font-title-lg text-base font-bold text-on-surface">SkillSwap Campus</span>
              </div>
              <p className="text-xs text-outline">
                © 2026 SkillSwap Campus. An open reciprocal peer-to-peer student knowledge platform.
              </p>
              <div className="flex items-center gap-5 text-xs font-medium">
                <button type="button" onClick={() => onNavigate('explore')} className="hover:text-on-surface">
                  Explore
                </button>
                <button type="button" onClick={() => onNavigate('dashboard')} className="hover:text-on-surface">
                  Dashboard
                </button>
                <button type="button" onClick={() => onOpenAuth('signin')} className="hover:text-on-surface">
                  Sign In
                </button>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  )
}
