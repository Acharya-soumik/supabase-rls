'use client'

import { useState } from 'react'
import { sendMessage, markAsRead } from './actions'
import { Database } from '@/types/database.types'
import { Send, Check, CheckCheck } from 'lucide-react'

type Message = Database['public']['Tables']['messages']['Row']

interface MessageListProps {
  initialMessages: Message[]
  userId: string
}

export function MessageList({ initialMessages, userId }: MessageListProps) {
  const [activeTab, setActiveTab] = useState<'inbox' | 'sent'>('inbox')
  
  const inboxMessages = initialMessages.filter(m => m.receiver_id === userId)
  const sentMessages = initialMessages.filter(m => m.sender_id === userId)
  
  const displayedMessages = activeTab === 'inbox' ? inboxMessages : sentMessages

  return (
    <div className="space-y-6">
      {/* Compose Box */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">New Message</h3>
        <form action={sendMessage} className="flex gap-4">
          <input
            name="receiverId"
            placeholder="Receiver User ID (UUID)"
            className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <input
            name="content"
            placeholder="Type your message..."
            className="flex-[2] p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition flex items-center gap-2"
          >
            <Send size={18} />
            Send
          </button>
        </form>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('inbox')}
          className={`px-6 py-3 font-medium transition ${
            activeTab === 'inbox'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Inbox ({inboxMessages.filter(m => !m.is_read).length} unread)
        </button>
        <button
          onClick={() => setActiveTab('sent')}
          className={`px-6 py-3 font-medium transition ${
            activeTab === 'sent'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Sent
        </button>
      </div>

      {/* Message List */}
      <div className="space-y-4">
        {displayedMessages.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            No messages in {activeTab}
          </div>
        ) : (
          displayedMessages.map((msg) => (
            <div
              key={msg.id}
              className={`p-4 rounded-lg border transition ${
                !msg.is_read && activeTab === 'inbox'
                  ? 'bg-blue-50 border-blue-100'
                  : 'bg-white border-gray-100'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-sm font-medium text-gray-500">
                    {activeTab === 'inbox' ? 'From: ' : 'To: '}
                  </span>
                  <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                    {activeTab === 'inbox' ? msg.sender_id : msg.receiver_id}
                  </span>
                </div>
                <div className="text-xs text-gray-400">
                  {new Date(msg.created_at).toLocaleString()}
                </div>
              </div>
              
              <p className="text-gray-800 my-2">{msg.content}</p>
              
              <div className="flex justify-end items-center gap-4 mt-2">
                {activeTab === 'inbox' && !msg.is_read && (
                  <button
                    onClick={() => markAsRead(msg.id)}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Mark as Read
                  </button>
                )}
                {activeTab === 'sent' && (
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    {msg.is_read ? (
                      <>
                        <CheckCheck size={14} className="text-green-500" />
                        <span>Read</span>
                      </>
                    ) : (
                      <>
                        <Check size={14} />
                        <span>Delivered</span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
