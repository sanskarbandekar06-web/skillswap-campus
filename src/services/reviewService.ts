import { storage } from './storageService'
import { Review, PortfolioItem } from '../types/database.types'

export const reviewService = {
  getReviewsForStudent(studentId: string): Review[] {
    const reviews = storage.getReviews().filter((r) => r.recipient_id === studentId)
    const profiles = storage.getProfiles()
    return reviews.map((r) => ({
      ...r,
      reviewer: profiles.find((p) => p.id === r.reviewer_id)
    }))
  },

  submitReview(payload: {
    exchangeId: string
    recipientId: string
    rating: number
    tags: string[]
    comment: string
  }): Review {
    const currentUserId = storage.getCurrentUserId()
    const all = storage.getReviews()

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      exchange_id: payload.exchangeId,
      reviewer_id: currentUserId,
      recipient_id: payload.recipientId,
      rating: payload.rating,
      tags: payload.tags,
      comment: payload.comment,
      created_at: new Date().toISOString()
    }

    all.unshift(newReview)
    storage.saveReviews(all)

    // Recalculate recipient average rating and count
    const studentReviews = all.filter((r) => r.recipient_id === payload.recipientId)
    const sum = studentReviews.reduce((acc, curr) => acc + curr.rating, 0)
    const avg = Number((sum / studentReviews.length).toFixed(2))

    const profiles = storage.getProfiles()
    const pIdx = profiles.findIndex((p) => p.id === payload.recipientId)
    if (pIdx >= 0) {
      profiles[pIdx].rating_avg = avg
      profiles[pIdx].rating_count = studentReviews.length
      storage.saveProfiles(profiles)
    }

    // Send notification to recipient
    const notifs = storage.getNotifications()
    const me = profiles.find((p) => p.id === currentUserId)
    notifs.unshift({
      id: `notif-${Date.now()}`,
      recipient_id: payload.recipientId,
      title: 'New Student Review Received ⭐',
      message: `${me?.full_name || 'Your partner'} gave you a ${payload.rating}-star review: "${payload.comment.slice(0, 50)}..."`,
      event_type: 'review_received',
      related_id: newReview.id,
      is_read: false,
      created_at: new Date().toISOString()
    })
    storage.saveNotifications(notifs)

    return newReview
  }
}

export const portfolioService = {
  getStudentPortfolio(studentId: string): PortfolioItem[] {
    return storage.getPortfolio().filter((item) => item.user_id === studentId)
  },

  addPortfolioItem(item: Omit<PortfolioItem, 'id' | 'created_at'>): PortfolioItem {
    const all = storage.getPortfolio()
    const newItem: PortfolioItem = {
      ...item,
      id: `port-${Date.now()}`,
      created_at: new Date().toISOString()
    }
    all.unshift(newItem)
    storage.savePortfolio(all)
    return newItem
  }
}
