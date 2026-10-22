import { storage } from './storageService'
import { ReciprocalMatch } from '../types/database.types'

export const matchingService = {
  getReciprocalMatchesForUser(userId: string): ReciprocalMatch[] {
    const allProfiles = storage.getProfiles()
    const allSkills = storage.getSkills().filter((s) => s.is_active)

    const currentUser = allProfiles.find((p) => p.id === userId)
    if (!currentUser) return []

    // Current user's skills
    const myTeaches = allSkills.filter((s) => s.user_id === userId && s.skill_type === 'teach')
    const myLearns = allSkills.filter((s) => s.user_id === userId && s.skill_type === 'learn')

    const otherStudents = allProfiles.filter((p) => p.id !== userId)
    const matches: ReciprocalMatch[] = []

    for (const peer of otherStudents) {
      const peerTeaches = allSkills.filter((s) => s.user_id === peer.id && s.skill_type === 'teach')
      const peerLearns = allSkills.filter((s) => s.user_id === peer.id && s.skill_type === 'learn')

      let score = 50 // Base score for verified peer
      const reasons: string[] = []

      // 1. Reciprocal complementarity: Peer teaches what I want to learn
      const teachingMatch = peerTeaches.find((pt) =>
        myLearns.some(
          (ml) =>
            ml.skill_name.toLowerCase().includes(pt.skill_name.toLowerCase()) ||
            pt.skill_name.toLowerCase().includes(ml.skill_name.toLowerCase()) ||
            ml.category === pt.category
        )
      )

      if (teachingMatch) {
        score += 25
        reasons.push(`Teaches "${teachingMatch.skill_name}" which is on your wishlist`)
      }

      // 2. Reciprocal complementarity: I teach what peer wants to learn
      const learningMatch = peerLearns.find((pl) =>
        myTeaches.some(
          (mt) =>
            mt.skill_name.toLowerCase().includes(pl.skill_name.toLowerCase()) ||
            pl.skill_name.toLowerCase().includes(mt.skill_name.toLowerCase()) ||
            mt.category === pl.category
        )
      )

      if (learningMatch) {
        score += 25
        reasons.push(`Wants to learn "${learningMatch.skill_name}" which you offer`)
      }

      // 3. Format compatibility
      if (
        currentUser.preferred_format === peer.preferred_format ||
        currentUser.preferred_format.includes('Hybrid') ||
        peer.preferred_format.includes('Hybrid')
      ) {
        score += 10
        reasons.push(`Compatible format (${peer.preferred_format})`)
      }

      // 4. Campus affinity
      if (currentUser.institution === peer.institution) {
        score += 10
        reasons.push(`Same campus community (${peer.institution.split('(')[0].trim()})`)
      }

      // Normalize score between 60 and 99
      const normalizedScore = Math.min(99, Math.max(65, score))

      matches.push({
        student: peer,
        match_score: normalizedScore,
        match_reasons: reasons.length > 0 ? reasons : ['Verified student in nearby campus hub'],
        skills_offered: peerTeaches,
        skills_wanted: peerLearns,
        teaching_match: teachingMatch?.skill_name,
        learning_match: learningMatch?.skill_name
      })
    }

    // Sort by match score descending
    return matches.sort((a, b) => b.match_score - a.match_score)
  }
}
