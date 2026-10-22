import React, { useState } from 'react'
import { SkillExchangeRequest } from '../../types/database.types'

interface PendingRequestsListProps {
  incoming: SkillExchangeRequest[]
  outgoing: SkillExchangeRequest[]
  onAccept: (id: string) => void
  onDecline: (id: string) => void
  onWithdraw: (id: string) => void
}

export const PendingRequestsList: React.FC<PendingRequestsListProps> = ({
  incoming,
  outgoing,
  onAccept,
  onDecline,
  onWithdraw
}) => {
  const [tab, setTab] = useState<'incoming' | 'outgoing'>('incoming')

  const pendingIncoming = incoming.filter((r) => r.status === 'pending')
  const pendingOutgoing = outgoing.filter((r) => r.status === 'pending')

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/30">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-outline-variant/20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
            <span className="material-symbols-outlined text-lg">sync_alt</span>
          </div>
          <div>
            <h3 className="font-headline-lg text-lg font-bold text-on-surface">Skill Barter Requests</h3>
            <span className="text-xs text-on-surface-variant font-medium">Manage pending reciprocal proposals</span>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex items-center p-1 bg-surface-container-low rounded-xl">
          <button
            type="button"
            onClick={() => setTab('incoming')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              tab === 'incoming'
                ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Incoming</span>
            {pendingIncoming.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-error text-on-error text-[10px]">
                {pendingIncoming.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setTab('outgoing')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              tab === 'outgoing'
                ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Outgoing</span>
            {pendingOutgoing.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-surface-container-high text-on-surface-variant text-[10px]">
                {pendingOutgoing.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      {tab === 'incoming' ? (
        pendingIncoming.length === 0 ? (
          <div className="text-center py-8 bg-surface-container-low/40 rounded-xl border border-dashed border-outline-variant/40">
            <span className="material-symbols-outlined text-3xl text-outline mb-1">mark_email_read</span>
            <p className="text-xs text-on-surface-variant font-medium">No pending incoming requests</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingIncoming.map((req) => (
              <div
                key={req.id}
                className="p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={req.requester?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                    alt={req.requester?.full_name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-primary-container/20"
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-on-surface">{req.requester?.full_name}</h4>
                      <span className="text-xs text-outline">• {req.requester?.institution.split('(')[0]}</span>
                    </div>

                    {/* Reciprocal Trade Pill */}
                    <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                      <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-secondary font-semibold">
                        Offers to teach: {req.offered_skill_name}
                      </span>
                      <span className="text-outline">↔</span>
                      <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-semibold">
                        Wants to learn: {req.requested_skill_name}
                      </span>
                    </div>

                    {req.message && (
                      <p className="text-xs text-on-surface-variant bg-surface-container-lowest p-2 rounded-lg italic">
                        "{req.message}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    type="button"
                    onClick={() => onDecline(req.id)}
                    className="px-3.5 py-2 rounded-xl border border-error/30 text-error hover:bg-error-container/40 text-xs font-semibold"
                  >
                    Decline
                  </button>
                  <button
                    type="button"
                    onClick={() => onAccept(req.id)}
                    className="px-4 py-2 rounded-xl bg-secondary text-on-secondary hover:bg-on-secondary-fixed-variant text-xs font-bold shadow-xs flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">check</span>
                    <span>Accept & Schedule</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        pendingOutgoing.length === 0 ? (
          <div className="text-center py-8 bg-surface-container-low/40 rounded-xl border border-dashed border-outline-variant/40">
            <span className="material-symbols-outlined text-3xl text-outline mb-1">outbox</span>
            <p className="text-xs text-on-surface-variant font-medium">No pending outgoing requests</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingOutgoing.map((req) => (
              <div
                key={req.id}
                className="p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={req.recipient?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                    alt={req.recipient?.full_name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-primary-container/20"
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-on-surface">Sent to {req.recipient?.full_name}</h4>
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                        Pending Peer Response
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                      <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-semibold">
                        You learn: {req.requested_skill_name}
                      </span>
                      <span className="text-outline">↔</span>
                      <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-secondary font-semibold">
                        You teach: {req.offered_skill_name}
                      </span>
                    </div>

                    <p className="text-xs text-outline">
                      Sent {new Date(req.created_at).toLocaleDateString()} • Format: {req.preferred_format}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onWithdraw(req.id)}
                  className="px-3.5 py-2 rounded-xl border border-outline-variant hover:bg-surface-container text-xs font-semibold text-on-surface-variant self-end md:self-center"
                >
                  Withdraw Proposal
                </button>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  )
}
