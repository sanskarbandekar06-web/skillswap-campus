import React, { useState } from 'react'
import { useNotification } from '../../context/NotificationContext'
import { reviewService } from '../../services/reviewService'

interface ReviewModalProps {
  isOpen: boolean
  exchangeId?: string
  recipientId: string
  recipientName: string
  onClose: () => void
  onSuccess: () => void
}

const REVIEW_TAGS = [
  'Super Clear',
  'Punctual',
  'Practical Examples',
  'Patient Mentor',
  'Code Master',
  '100% Reciprocal',
  'Great Communicator',
  'High Energy'
]

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  exchangeId = 'exchange-manual',
  recipientId,
  recipientName,
  onClose,
  onSuccess
}) => {
  const { showToast } = useNotification()
  const [rating, setRating] = useState(5)
  const [selectedTags, setSelectedTags] = useState<string[]>(['Super Clear', '100% Reciprocal'])
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) {
      showToast('Please add a short comment about your exchange', 'error')
      return
    }

    setIsSubmitting(true)
    try {
      reviewService.submitReview({
        exchangeId,
        recipientId,
        rating,
        tags: selectedTags,
        comment
      })

      showToast(`Review submitted for ${recipientName}! Thank you for building campus trust. ⭐`, 'success')
      onSuccess()
      onClose()
    } catch (err: any) {
      showToast(err?.message || 'Failed to submit review', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 p-6 sm:p-8 overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-outline hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="flex items-center gap-3 pb-4 mb-5 border-b border-outline-variant/20">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
          </div>
          <div>
            <h3 className="font-headline-lg text-lg font-bold text-on-surface">Peer Exchange Review</h3>
            <span className="text-xs text-on-surface-variant font-medium">Rate your 1:1 learning barter with {recipientName}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Star Rating Selector */}
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-2">Overall Experience</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform"
                >
                  <span
                    className={`material-symbols-outlined text-3xl ${
                      star <= rating ? 'text-amber-500' : 'text-surface-container-high'
                    }`}
                    style={{ fontVariationSettings: star <= rating ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    star
                  </span>
                </button>
              ))}
              <span className="ml-2 text-xs font-bold text-on-surface">{rating} out of 5 stars</span>
            </div>
          </div>

          {/* Feedback Tag Chips */}
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-2">Praise & Endorsements</label>
            <div className="flex flex-wrap gap-1.5">
              {REVIEW_TAGS.map((tag) => {
                const isSelected = selectedTags.includes(tag)
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-secondary text-on-secondary shadow-xs'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Written feedback */}
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">Peer Feedback Note</label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you learn? How clear was the explanation? Would you recommend swapping with them?"
              className="w-full p-2.5 rounded-xl border border-outline-variant text-xs outline-none focus:border-primary-container"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:bg-on-secondary-fixed-variant transition-all shadow-md flex items-center gap-1.5 disabled:opacity-60"
            >
              <span>{isSubmitting ? 'Submitting...' : 'Submit Peer Review'}</span>
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
