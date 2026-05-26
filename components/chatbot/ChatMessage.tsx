import type { Message } from '@/hooks/useChat'

export default function ChatMessage({ msg }: { msg: Message }) {
  const isBot = msg.role === 'assistant'
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-[13px] leading-relaxed font-[family-name:var(--font-inter)] ${
        isBot
          ? 'bg-white/6 text-white/80 rounded-tl-sm'
          : 'bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white rounded-tr-sm'
      }`}>
        {msg.content || <span className="opacity-40 animate-pulse">●●●</span>}
      </div>
    </div>
  )
}
