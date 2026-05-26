'use client'
import { motion } from 'framer-motion'

const TEL = '+421 900 000 000'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-20 overflow-hidden">
      {/* Pozadie — gradient + grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#1a2744] to-[#0a1220]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(rgba(26,154,214,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26,154,214,0.04) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#060a14]/40 via-transparent to-[#060a14]/97" />

      {/* VIDEO PLACEHOLDER */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="border-2 border-dashed border-[#1A9AD6]/20 rounded-2xl px-10 py-6 text-center">
          <div className="text-4xl mb-2 opacity-30">🎬</div>
          <p className="text-[11px] text-[#1A9AD6]/40 uppercase tracking-widest font-[family-name:var(--font-inter)]">
            Video z práce — klient dodá
          </p>
        </div>
      </div>

      {/* Accent line top */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#1A9AD6] to-[#F5A623]" />

      {/* Content — stagger animation */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
            hidden: {},
          }}
        >
          {[
            // eyebrow
            <div key="eyebrow" className="flex items-center gap-2 mb-5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#1A9AD6]" />
              <span className="text-[11px] font-semibold text-[#1A9AD6] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">
                Hydroizolácia existujúcich stavieb · Topoľčany & okolie
              </span>
            </div>,
            // H1
            <h1 key="h1" className="text-[clamp(36px,5vw,64px)] font-black leading-[1.05] tracking-[-2px] text-white mb-5 max-w-3xl">
              Váš dom má<br />vlhké základy?<br /><span className="text-[#F5A623]">Máme riešenie.</span>
            </h1>,
            // subtext
            <p key="sub" className="text-[16px] leading-relaxed text-white/60 font-[family-name:var(--font-inter)] mb-8 max-w-xl">
              Podrezávanie je jediná trvalá metóda hydroizolácie existujúcich stavieb.
              Bez búrania — s <strong className="text-white/85">10-ročnou zárukou</strong>.
            </p>,
            // CTAs
            <div key="ctas" className="flex flex-wrap gap-3 mb-10">
              <a href={`tel:${TEL.replace(/\s/g,'')}`} className="bg-[#1A9AD6] text-white px-7 py-4 rounded-xl text-[15px] font-bold flex items-center gap-2">
                📞 Zavolajte nám zadarmo
              </a>
              <a href="#process" className="bg-white/6 border border-white/15 text-white/85 px-7 py-4 rounded-xl text-[15px] font-semibold">
                Ako to funguje? →
              </a>
            </div>,
            // trust pills
            <div key="trust" className="flex flex-wrap gap-5">
              {[
                { icon: '✅', val: '500+', label: 'domov' },
                { icon: '🏅', val: '20 rokov', label: 'skúseností' },
                { icon: '🛡️', val: '10r záruka', label: 'na prácu' },
                { icon: '📍', val: 'Topoľčany', label: '· Partizánske · Trenčín' },
              ].map((p) => (
                <div key={p.val} className="flex items-center gap-2">
                  <span>{p.icon}</span>
                  <span className="text-[12px] text-white/50 font-[family-name:var(--font-inter)]">
                    <strong className="text-white/85">{p.val}</strong> {p.label}
                  </span>
                </div>
              ))}
            </div>,
          ].map((el, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } },
              }}
            >
              {el}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-12 flex flex-col items-center gap-1.5">
        <span className="text-[9px] tracking-[2px] uppercase text-white/30 [writing-mode:vertical-rl] font-[family-name:var(--font-inter)]">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#1A9AD6]/60" />
      </div>
    </section>
  )
}
