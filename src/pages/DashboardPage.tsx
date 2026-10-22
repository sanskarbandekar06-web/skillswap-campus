import React, { useState, useEffect } from 'react'
import { Sidebar } from '../components/common/Sidebar'
import { Header } from '../components/common/Header'
import { WelcomeBanner } from '../components/dashboard/WelcomeBanner'
import { ProfileCompletionCard } from '../components/dashboard/ProfileCompletionCard'
import { BentoMetricCards } from '../components/dashboard/BentoMetricCards'
import { ReciprocalMatchesPreview } from '../components/dashboard/ReciprocalMatchesPreview'
import { UpcomingSessionsList } from '../components/dashboard/UpcomingSessionsList'
import { PendingRequestsList } from '../components/dashboard/PendingRequestsList'
import { CreateSkillModal } from '../components/skills/CreateSkillModal'
import { ProposeSwapModal } from '../components/explore/ProposeSwapModal'
import { ScheduleSessionModal } from '../components/exchanges/ScheduleSessionModal'
import { ReviewModal } from '../components/reviews/ReviewModal'
import { OnboardingModal } from '../components/auth/OnboardingModal'
import { useAuth } from '../context/AuthContext'
import { skillsService, StudentSkillCardData } from '../services/skillsService'
import { exchangeService } from '../services/exchangeService'
import { sessionService } from '../services/sessionService'
import { matchingService } from '../services/matchingService'
import { Session, ReciprocalMatch } from '../types/database.types'

interface DashboardPageProps {
  onNavigate: (path: string) => void
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { user, refreshProfile } = useAuth()

  // Modal triggers
  const [isListSkillOpen, setIsListSkillOpen] = useState(false)
  const [isScheduleOpen, setIsScheduleOpen] = useState(false)
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false)
  const [isProposeSwapOpen, setIsProposeSwapOpen] = useState(false)
  const [targetCard, setTargetCard] = useState<StudentSkillCardData | null>(null)

  // Automatically trigger onboarding modal for new un-onboarded students
  useEffect(() => {
    if (user && !user.is_onboarded) {
      setIsOnboardingOpen(true)
    }
  }, [user?.id, user?.is_onboarded])

  // Review modal state
  const [reviewSession, setReviewSession] = useState<{ id: string; recipientId: string; recipientName: string } | null>(null)

  // Data fetching
  const userSkills = user ? skillsService.getSkillsByUserId(user.id) : []
  const teachSkills = userSkills.filter((s) => s.skill_type === 'teach')
  const learnSkills = userSkills.filter((s) => s.skill_type === 'learn')

  const { incoming, outgoing } = user ? exchangeService.getUserRequests(user.id) : { incoming: [], outgoing: [] }
  const sessions = user ? sessionService.getUserSessions(user.id) : []
  const matches = user ? matchingService.getReciprocalMatchesForUser(user.id) : []

  // Handlers
  const handleAcceptRequest = (requestId: string) => {
    exchangeService.acceptRequest(requestId)
    refreshProfile()
  }

  const handleDeclineRequest = (requestId: string) => {
    exchangeService.declineRequest(requestId)
    refreshProfile()
  }

  const handleWithdrawRequest = (requestId: string) => {
    exchangeService.withdrawRequest(requestId)
    refreshProfile()
  }

  const handleCompleteSession = (sessionId: string) => {
    const completed = exchangeService.completeExchange(sessionId)
    const partnerId = completed.host_id === user?.id ? completed.participant_id : completed.host_id
    const partnerName = completed.partner?.full_name || 'Student Partner'
    refreshProfile()

    // Prompt user with review modal for completed exchange!
    setReviewSession({
      id: completed.id,
      recipientId: partnerId,
      recipientName: partnerName
    })
  }

  const handleProposeSwapFromMatch = (match: ReciprocalMatch) => {
    setTargetCard({
      student: match.student,
      teachSkills: match.skills_offered,
      learnSkills: match.skills_wanted
    })
    setIsProposeSwapOpen(true)
  }

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen">
      {/* Sidebar */}
      <Sidebar
        currentPath="dashboard"
        onNavigate={onNavigate}
        onOpenListSkill={() => setIsListSkillOpen(true)}
      />

      <div className="pl-64">
        {/* Header */}
        <Header
          onOpenListSkill={() => setIsListSkillOpen(true)}
          onNavigate={onNavigate}
        />

        {/* Main Dashboard Canvas */}
        <main className="relative pt-20 w-full min-h-screen bg-surface px-8 py-6">
          <div className="max-w-7xl mx-auto flex flex-col w-full">
            {/* Top Welcome Banner */}
            <WelcomeBanner
              user={user}
              pendingRequestsCount={incoming.filter((r) => r.status === 'pending').length}
              onOfferSkill={() => setIsListSkillOpen(true)}
              onFindPartner={() => onNavigate('explore')}
              onViewRequests={() => onNavigate('exchanges')}
            />

            {/* Profile Completion Strip */}
            <ProfileCompletionCard
              user={user}
              onComplete={() => setIsOnboardingOpen(true)}
            />

            {/* Bento Metric Cards (4 Columns) */}
            <BentoMetricCards
              user={user}
              teachSkills={teachSkills}
              learnSkills={learnSkills}
            />

            {/* Reciprocal Matches Preview */}
            <ReciprocalMatchesPreview
              matches={matches}
              onProposeSwap={handleProposeSwapFromMatch}
              onExploreMore={() => onNavigate('explore')}
            />

            {/* Bottom 2-Column Split: Upcoming Sessions & Requests */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <UpcomingSessionsList
                sessions={sessions}
                onCompleteSession={handleCompleteSession}
                onRescheduleSession={() => setIsScheduleOpen(true)}
                onNavigateToCalendar={() => onNavigate('calendar')}
              />

              <PendingRequestsList
                incoming={incoming}
                outgoing={outgoing}
                onAccept={handleAcceptRequest}
                onDecline={handleDeclineRequest}
                onWithdraw={handleWithdrawRequest}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <CreateSkillModal
        isOpen={isListSkillOpen}
        onClose={() => setIsListSkillOpen(false)}
        onSuccess={() => refreshProfile()}
      />

      <ScheduleSessionModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        onSuccess={() => refreshProfile()}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
      />

      <ProposeSwapModal
        isOpen={isProposeSwapOpen}
        targetCard={targetCard}
        onClose={() => setIsProposeSwapOpen(false)}
        onSuccess={() => refreshProfile()}
      />

      {reviewSession && (
        <ReviewModal
          isOpen={true}
          exchangeId={reviewSession.id}
          recipientId={reviewSession.recipientId}
          recipientName={reviewSession.recipientName}
          onClose={() => setReviewSession(null)}
          onSuccess={() => refreshProfile()}
        />
      )}
    </div>
  )
}
