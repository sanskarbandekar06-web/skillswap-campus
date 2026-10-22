import React from 'react'

interface MembershipModalProps {
  isOpen: boolean
  onClose: () => void
}

export const MembershipModal: React.FC<MembershipModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 p-6 sm:p-8 overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-outline hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="text-center max-w-md mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider mb-2">
            Campus Barter Model
          </span>
          <h2 className="font-headline-lg text-2xl font-bold text-on-surface">SkillSwap Campus Tiers</h2>
          <p className="text-xs text-on-surface-variant mt-1">
            Skill exchange is 100% free for all university students. No cash is ever required to learn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {/* Free Standard Tier */}
          <div className="p-5 rounded-2xl bg-surface-container-low/70 border-2 border-primary-container/40 flex flex-col justify-between relative">
            <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary-container text-on-primary text-[10px] font-bold">
              Current Plan
            </span>
            <div>
              <h3 className="font-headline-lg text-lg font-bold text-on-surface">Free Campus Student</h3>
              <p className="text-xs text-outline mb-4">Everything needed for 1:1 peer skill barter</p>

              <div className="text-2xl font-extrabold text-on-surface mb-4">
                ₹0 <span className="text-xs font-normal text-outline">/ semester</span>
              </div>

              <ul className="space-y-2.5 text-xs text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Unlimited 1:1 reciprocal skill swaps</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Explore 240+ campus skill taxonomy</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Smart matching recommendations</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Interactive barter scheduling calendar</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Verified peer reviews and portfolio</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              disabled
              className="w-full py-2.5 rounded-xl bg-surface-container text-on-surface text-xs font-bold cursor-default"
            >
              Active for All Verified Students
            </button>
          </div>

          {/* Campus Pro (Honest Preview) */}
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex flex-col justify-between opacity-90">
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-headline-lg text-lg font-bold text-on-surface">Campus Pro</h3>
                <span className="px-2 py-0.5 rounded-full bg-surface-container text-outline text-[10px] font-bold uppercase">
                  Coming Soon
                </span>
              </div>
              <p className="text-xs text-outline mb-4">Enhanced club & department discovery</p>

              <div className="text-2xl font-extrabold text-on-surface mb-4">
                Campus Sponsored
              </div>

              <ul className="space-y-2.5 text-xs text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">add_circle</span>
                  <span>Priority search spotlight across NCR hubs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">add_circle</span>
                  <span>Advanced multi-term availability filters</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">add_circle</span>
                  <span>Exportable LinkedIn skill endorsement credentials</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">add_circle</span>
                  <span>Campus club lead badge & team spaces</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              disabled
              className="w-full py-2.5 rounded-xl border border-outline-variant text-outline text-xs font-semibold cursor-not-allowed"
            >
              Payment Gateways Intentionally Disabled
            </button>
          </div>
        </div>

        <p className="text-[11px] text-center text-outline">
          Note: SkillSwap Campus is dedicated to open student education. Payments are disabled in accordance with student safety policies.
        </p>
      </div>
    </div>
  )
}
