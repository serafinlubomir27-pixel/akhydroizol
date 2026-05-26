'use client'
import { useRef, useEffect, useState, KeyboardEvent } from 'react'
import { useChat } from '@/hooks/useChat'
import ChatMessage from './ChatMessage'

const WELCOME: import('@/hooks/useChat').Message = {
  role: 'assistant',
  content: 'Dobrý deň! Som AI asistent AK Hydroizol. Môžem vám pomôcť s otázkami o podrezávaní, cenách alebo obhliadke. Čo vás zaujíma?',
}

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { messages, loading, send } = useChat()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const allMessages = [WELCOME, ...messages]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [allMessages.length])

  const handleSend = () => { send(input); setInput('') }
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 py-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-lg">🤖</div>
        <div className="flex-1">
          <div className="text-[14px] font-bold text-white">AK Hydroizol AI Asistent</div>
          <div className="text-[11px] text-white/60 font-[family-name:var(--font-inter)]">Powered by Claude · Online 24/7</div>
        </div>
        <div className="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_6px_#4ade80]" />
        <button onClick={onClose} className="text-white/60 hover:text-white ml-2 text-lg">✕</button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {allMessages.map((msg, i) => <ChatMessage key={i} msg={msg} />)}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/6 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          placeholder="Napíšte otázku..."
          className="flex-1 bg-white/5 border border-white/8 rounded-lg px-3 py-2.5 text-[13px] text-white/70 placeholder:text-white/25 font-[family-name:var(--font-inter)] focus:outline-none focus:border-[#7c3aed]/50"
          disabled={loading}
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}
          className="w-9 h-9 bg-[#7c3aed] rounded-lg flex items-center justify-center text-white disabled:opacity-40 shrink-0">
          ➤
        </button>
      </div>
    </div>
  )
}
