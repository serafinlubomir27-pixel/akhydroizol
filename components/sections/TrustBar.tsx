const STATS = [
  { icon: '🏗️', val: '500+', label: 'zrealizovaných domov' },
  { icon: '📅', val: '20 rokov', label: 'na trhu' },
  { icon: '🛡️', val: '10 rokov', label: 'záruka na prácu' },
  { icon: '📍', val: '5 regiónov', label: 'Topoľčany · Partizánske · Trenčín' },
  { icon: '🤖', val: 'AI poradca', label: 'Opýtajte sa kedykoľvek' },
]

export default function TrustBar() {
  return (
    <div className="bg-[#0d1626] border-y border-[#1A9AD6]/15 px-8 py-5">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-6">
        {STATS.map((s, i) => (
          <div key={s.val} className="flex items-center gap-2.5 flex-1 min-w-[140px]">
            {i > 0 && <div className="hidden lg:block w-px h-9 bg-white/6 mr-4" />}
            <span className="text-xl">{s.icon}</span>
            <div>
              <div className="text-[18px] font-black text-[#F5A623] leading-none">{s.val}</div>
              <div className="text-[11px] text-white/45 font-[family-name:var(--font-inter)] mt-0.5">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
