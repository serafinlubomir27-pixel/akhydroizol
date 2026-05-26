import CountUp from '@/components/ui/CountUp'

const STATS = [
  { icon: '🏗️', target: 500, suffix: '+', label: 'zrealizovaných domov', sub: 'od roku 2004' },
  { icon: '📅', target: 20, suffix: ' r', label: 'skúseností v odbore', sub: 'od roku 2004' },
  { icon: '🛡️', target: 10, suffix: ' r', label: 'záruka na každú prácu', sub: 'písomne' },
  { icon: '📍', target: 5, suffix: '', label: 'regiónov pôsobenia', sub: 'Topoľčany · Trenčín · Nitra' },
  { icon: '⏱️', target: 24, suffix: ' h', label: 'do odpovede', sub: 'obhliadka zadarmo' },
]

export default function StatsSection() {
  return (
    <section className="py-20 px-8 bg-gradient-to-br from-[#0a0f1e] via-[#0d1830] to-[#0a0f1e] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5A623] to-[#1A9AD6]" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#1A9AD6]/7 blur-3xl" />
        <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-[#F5A623]/5 blur-3xl" />
      </div>
      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-2 md:grid-cols-5 gap-6">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-2xl mb-2 opacity-90">{s.icon}</div>
            <div className="text-[48px] font-black text-[#F5A623] leading-none tracking-[-2px] mb-1">
              <CountUp target={s.target} suffix={s.suffix} />
            </div>
            <div className="text-[13px] text-white/50 font-[family-name:var(--font-inter)] mb-1">{s.label}</div>
            <div className="text-[11px] text-white/25 font-[family-name:var(--font-inter)]">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
