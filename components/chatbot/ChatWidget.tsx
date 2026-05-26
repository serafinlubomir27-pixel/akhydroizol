'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ChatPanel from './ChatPanel'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 w-[340px] h-[480px] bg-[#0d1626] border border-[#7c3aed]/20 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
          >
            <ChatPanel onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating bubble */}
      <button
        id="chat-trigger"
        onClick={() => setOpen(!open)}
        className="w-14 h-14 bg-[#7c3aed] rounded-full flex items-center justify-center text-2xl shadow-[0_4px_20px_rgba(124,58,237,0.5)] hover:scale-105 transition-transform"
        aria-label="Otvoriť AI asistenta"
      >
        {open ? '✕' : '🤖'}
      </button>
    </div>
  )
}
