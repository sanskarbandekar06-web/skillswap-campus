import React, { useState } from 'react'
import { Sidebar } from '../components/common/Sidebar'
import { Header } from '../components/common/Header'
import { CreateSkillModal } from '../components/skills/CreateSkillModal'
import { useAuth } from '../context/AuthContext'
import { messageService } from '../services/messageService'

interface MessagesPageProps {
  onNavigate: (path: string) => void
}

export const MessagesPage: React.FC<MessagesPageProps> = ({ onNavigate }) => {
  const { user, refreshProfile } = useAuth()
  const [isListSkillOpen, setIsListSkillOpen] = useState(false)
  const [inputMessage, setInputMessage] = useState('')

  const convos = user ? messageService.getUserConversations(user.id) : []
  const [activeConvoId, setActiveConvoId] = useState<string>(convos[0]?.id || '')

  const activeConvo = convos.find((c) => c.id === activeConvoId) || convos[0]
  const messages = activeConvo ? messageService.getMessages(activeConvo.id) : []

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputMessage.trim() || !activeConvo) return

    messageService.sendMessage(activeConvo.id, inputMessage.trim())
    setInputMessage('')
    refreshProfile()
  }

  return (
    <div className="bg-surface font-sans text-on-surface antialiased min-h-screen">
      <Sidebar
        currentPath="messages"
        onNavigate={onNavigate}
        onOpenListSkill={() => setIsListSkillOpen(true)}
      />

      <div className="pl-64">
        <Header
          onOpenListSkill={() => setIsListSkillOpen(true)}
          onNavigate={onNavigate}
        />

        <main className="relative pt-20 w-full min-h-screen bg-surface px-8 py-6">
          <div className="max-w-7xl mx-auto flex flex-col w-full h-[calc(100vh-120px)]">
            <div className="pb-4">
              <h1 className="font-headline-lg text-2xl font-extrabold text-on-surface tracking-tight">
                Exchange Discussions
              </h1>
              <p className="text-xs text-on-surface-variant">
                Direct peer-to-peer conversations coordinate your 1:1 barter sessions.
              </p>
            </div>

            {/* Two-Pane Messaging Layout */}
            <div className="flex-1 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 flex overflow-hidden">
              {/* Left Pane: Conversation List */}
              <div className="w-80 border-r border-outline-variant/30 flex flex-col bg-surface-container-low/40">
                <div className="p-4 border-b border-outline-variant/20 flex items-center justify-between">
                  <span className="text-xs font-bold text-on-surface uppercase tracking-wider">
                    Conversations ({convos.length})
                  </span>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-outline-variant/10">
                  {convos.length === 0 ? (
                    <div className="p-8 text-center text-xs text-outline">
                      No active conversations yet
                    </div>
                  ) : (
                    convos.map((convo) => {
                      const isActive = convo.id === activeConvo?.id
                      return (
                        <div
                          key={convo.id}
                          onClick={() => setActiveConvoId(convo.id)}
                          className={`p-4 cursor-pointer transition-colors flex items-start gap-3 ${
                            isActive
                              ? 'bg-surface-container-lowest border-l-4 border-primary-container shadow-xs'
                              : 'hover:bg-surface-container-low'
                          }`}
                        >
                          <img
                            src={convo.partner?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                            alt={convo.partner?.full_name}
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-container/20 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-0.5">
                              <h4 className="text-xs font-bold text-on-surface truncate">
                                {convo.partner?.full_name || 'Student Partner'}
                              </h4>
                              <span className="text-[10px] text-outline flex-shrink-0">
                                {new Date(convo.last_message_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-[11px] text-on-surface-variant truncate">
                              {convo.last_message || 'Active exchange thread'}
                            </p>
                          </div>
                          {convo.unread_count && convo.unread_count > 0 ? (
                            <span className="w-4 h-4 rounded-full bg-primary-container text-on-primary text-[9px] font-bold flex items-center justify-center">
                              {convo.unread_count}
                            </span>
                          ) : null}
                        </div>
                      )
                    })
                  )}
                </div>
              </div>

              {/* Right Pane: Active Thread */}
              {activeConvo ? (
                <div className="flex-1 flex flex-col justify-between bg-surface-container-lowest">
                  {/* Thread Header */}
                  <div className="p-4 border-b border-outline-variant/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={activeConvo.partner?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                        alt={activeConvo.partner?.full_name}
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-container/20"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-on-surface">
                          {activeConvo.partner?.full_name}
                        </h3>
                        <span className="text-[11px] text-secondary font-medium">
                          {activeConvo.partner?.institution.split('(')[0]} • Verified Peer
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('calendar')}
                      className="px-3 py-1.5 rounded-lg border border-outline-variant text-xs font-semibold text-primary hover:bg-surface-container flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">calendar_today</span>
                      <span>Schedule Session</span>
                    </button>
                  </div>

                  {/* Messages Feed */}
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {messages.map((m) => {
                      const isMe = m.sender_id === user?.id
                      return (
                        <div
                          key={m.id}
                          className={`flex items-end gap-2.5 ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                          {!isMe && (
                            <img
                              src={m.sender?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                              alt="Sender"
                              className="w-7 h-7 rounded-full object-cover"
                            />
                          )}
                          <div
                            className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                              isMe
                                ? 'bg-primary-container text-on-primary rounded-br-none shadow-xs'
                                : 'bg-surface-container-low text-on-surface rounded-bl-none border border-outline-variant/20'
                            }`}
                          >
                            <p>{m.content}</p>
                            <span
                              className={`text-[9px] mt-1 block text-right ${
                                isMe ? 'text-on-primary/70' : 'text-outline'
                              }`}
                            >
                              {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Message Composer */}
                  <form onSubmit={handleSendMessage} className="p-4 border-t border-outline-variant/20 flex items-center gap-3">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder={`Message ${activeConvo.partner?.full_name?.split(' ')[0] || 'partner'}...`}
                      className="flex-1 h-11 px-4 bg-surface-container-low rounded-xl border border-outline-variant/40 text-xs focus:border-primary-container outline-none"
                    />
                    <button
                      type="submit"
                      className="h-11 px-5 rounded-xl bg-primary-container text-on-primary font-bold text-xs hover:bg-primary transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <span>Send</span>
                      <span className="material-symbols-outlined text-sm">send</span>
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-outline text-xs">
                  Select a conversation to start chatting
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <CreateSkillModal
        isOpen={isListSkillOpen}
        onClose={() => setIsListSkillOpen(false)}
        onSuccess={() => refreshProfile()}
      />
    </div>
  )
}
