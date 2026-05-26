'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const STEPS = [
  { num: 1, icon: '📞', title: 'Bezplatná konzultácia', desc: 'Zavoláte alebo vyplníte formulár. Do 24 hodín sa ozveme a dohodneme obhliadku — zadarmo, bez záväzkov.', badge: 'Do 24h', color: 'blue' },
  { num: 2, icon: '📐', title: 'Obhliadka a meranie', desc: 'Prídem osobne, zmeriam rozsah vlhkosti a typ muriva. Dostanete konkrétnu cenovú ponuku priamo na mieste.', badge: 'Zadarmo', color: 'blue' },
  { num: 3, icon: '🔧', title: 'Realizácia prác', desc: 'Diamantovým lanom prerežeme murivo, vložíme hydroizolačnú fóliu. Práce trvajú 1–3 dni, bez búrania.', badge: '1–3 dni', color: 'gold' },
  { num: 4, icon: '🛡️', title: 'Odovzdanie + záruka', desc: 'Prácu odovzdáme s písomnou zárukou na 10 rokov. Žiadna vlhkosť, žiadne starosti — garantovane.', badge: '10r záruka', color: 'green' },
]

const BADGE_STYLES: Record<string, string> = {
  blue: 'bg-[#1A9AD6]/15 text-[#1A9AD6]',
  gold: 'bg-[#F5A623]/15 text-[#F5A623]',
  green: 'bg-[#16a34a]/15 text-[#4ade80]',
}

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="process" className="py-20 px-8 bg-[#060a14] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(26,154,214,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,154,214,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1A9AD6]" />
            <span className="text-[10px] font-bold text-[#1A9AD6] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Ako to funguje</span>
          </div>
          <h2 className="text-[38px] font-black tracking-[-1.5px] text-white mb-3">4 kroky k suchému domu</h2>
          <p className="text-[15px] text-white/45 font-[family-name:var(--font-inter)]">Od prvého kontaktu po hotovú prácu — jednoducho a transparentne</p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-0">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15, ease: [0.22,1,0.36,1] }}
              className="relative flex flex-col items-center text-center px-5"
            >
              {/* Connector */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] right-0 h-[2px] bg-gradient-to-r from-[#1A9AD6]/50 to-[#1A9AD6]/15 z-0" />
              )}
              <div className="relative z-10 w-16 h-16 rounded-full bg-[#1A9AD6] flex items-center justify-center text-[22px] font-black text-white shadow-[0_0_0_8px_rgba(26,154,214,0.12),0_0_0_16px_rgba(26,154,214,0.05)] mb-5">
                {step.num}
              </div>
              <div className="text-[28px] mb-3">{step.icon}</div>
              <h3 className="text-[16px] font-black text-white mb-2">{step.title}</h3>
              <p className="text-[13px] text-white/50 leading-relaxed font-[family-name:var(--font-inter)] mb-3">{step.desc}</p>
              <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${BADGE_STYLES[step.color]} font-[family-name:var(--font-inter)]`}>
                {step.badge}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="text-center mt-8 text-[12px] text-[#1A9AD6]/50 font-[family-name:var(--font-inter)]">
          Tieto kroky sú súčasťou HowTo JSON-LD schémy pre Google a AI vyhľadávanie
        </p>
      </div>
    </section>
  )
}
