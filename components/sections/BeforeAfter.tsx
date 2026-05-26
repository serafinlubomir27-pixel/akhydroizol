'use client'
import { useRef, useState, useCallback } from 'react'

const TEL = '+421 900 000 000'

// Keď klient dodá videá, nahrať do public/before.mp4 a public/after.mp4
const BEFORE_SRC = '/before.mp4'
const AFTER_SRC  = '/after.mp4'

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50) // 0–100 %
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateSlider = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const { left, width } = el.getBoundingClientRect()
    const pct = Math.max(2, Math.min(98, ((clientX - left) / width) * 100))
    setSliderPos(pct)
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateSlider(e.clientX)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) updateSlider(e.clientX)
  }
  const onPointerUp = () => { dragging.current = false }

  return (
    <section id="before-after" className="py-20 px-8 bg-[#08101e] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(rgba(26,154,214,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26,154,214,0.03) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1A9AD6]" />
            <span className="text-[10px] font-bold text-[#1A9AD6] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">
              Výsledky práce
            </span>
          </div>
          <h2 className="text-[36px] font-black tracking-[-1px] text-white mb-3">
            Pred a po podrezávaní
          </h2>
          <p className="text-[15px] text-white/50 font-[family-name:var(--font-inter)]">
            Potiahnite slider a porovnajte výsledok — reálne záznamy z realizácií
          </p>
        </div>

        {/* Slider */}
        <div
          ref={containerRef}
          className="relative rounded-2xl overflow-hidden border border-[#1A9AD6]/20 shadow-[0_32px_80px_rgba(0,0,0,0.6)] mb-6 select-none touch-none"
          style={{ aspectRatio: '16/9', cursor: 'ew-resize' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          {/* ── AFTER — spodná vrstva, vždy plná šírka ── */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#071a0e] to-[#0a2615]">
            <video
              src={AFTER_SRC}
              autoPlay loop muted playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Fallback placeholder keď video neexistuje */}
            <div className="absolute inset-0 flex items-center justify-end pr-[8%] pointer-events-none">
              <div className="text-center opacity-25">
                <div className="text-5xl mb-2">✨</div>
                <p className="text-white text-[11px] uppercase tracking-widest font-[family-name:var(--font-inter)]">
                  Suché murivo
                </p>
              </div>
            </div>
          </div>

          {/* ── BEFORE — horná vrstva, orezaná zľava po sliderPos ── */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#1a0805] to-[#2d1008]"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <video
              src={BEFORE_SRC}
              autoPlay loop muted playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Fallback placeholder */}
            <div className="absolute inset-0 flex items-center justify-start pl-[8%] pointer-events-none">
              <div className="text-center opacity-25">
                <div className="text-5xl mb-2">💧</div>
                <p className="text-white text-[11px] uppercase tracking-widest font-[family-name:var(--font-inter)]">
                  Vlhké murivo
                </p>
              </div>
            </div>
          </div>

          {/* ── Deliaca čiara ── */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.7)] pointer-events-none"
            style={{ left: `calc(${sliderPos}% - 1px)` }}
          />

          {/* ── Handle ── */}
          <div
            className="absolute top-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_24px_rgba(0,0,0,0.5)] text-[#0d1626] font-black text-lg pointer-events-none"
            style={{ left: `${sliderPos}%`, transform: 'translate(-50%, -50%)' }}
          >
            ⇔
          </div>

          {/* ── Štítky ── */}
          <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1.5 rounded-lg pointer-events-none">
            PRED
          </div>
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1.5 rounded-lg pointer-events-none">
            PO
          </div>
        </div>

        <p className="text-center text-[13px] text-white/35 font-[family-name:var(--font-inter)] mb-8">
          ← Potiahnite slider myšou alebo prstom →&nbsp;&nbsp;|&nbsp;&nbsp;
          <span className="text-[#1A9AD6]">Reálne záznamy z realizácií</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a href="#contact" className="bg-[#1A9AD6] text-white px-8 py-4 rounded-xl text-[15px] font-bold">
            📞 Chcem takýto výsledok
          </a>
          <div className="text-center">
            <span className="block text-[11px] text-white/35 font-[family-name:var(--font-inter)]">alebo zavolajte priamo</span>
            <a href={`tel:${TEL.replace(/\s/g, '')}`} className="text-[20px] font-black text-[#F5A623]">{TEL}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
