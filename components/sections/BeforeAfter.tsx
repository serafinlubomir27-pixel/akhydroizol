'use client'
import ReactCompareImage from 'react-compare-image'

const TEL = '+421 900 000 000'

// Placeholder SVG dáta URI — nahradiť reálnymi fotkami
const BEFORE_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect fill='%231a0f0a' width='800' height='500'/%3E%3Ctext x='400' y='240' text-anchor='middle' fill='rgba(255,255,255,0.2)' font-size='18' font-family='sans-serif'%3EPRED — Vlhká stena%3C/text%3E%3Ctext x='400' y='270' text-anchor='middle' fill='rgba(255,255,255,0.1)' font-size='13' font-family='sans-serif'%3EKlient dodá fotku%3C/text%3E%3C/svg%3E"
const AFTER_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect fill='%230a1a0d' width='800' height='500'/%3E%3Ctext x='400' y='240' text-anchor='middle' fill='rgba(255,255,255,0.2)' font-size='18' font-family='sans-serif'%3EPO — Opravená stena%3C/text%3E%3Ctext x='400' y='270' text-anchor='middle' fill='rgba(255,255,255,0.1)' font-size='13' font-family='sans-serif'%3EKlient dodá fotku%3C/text%3E%3C/svg%3E"

export default function BeforeAfter() {
  return (
    <section id="before-after" className="py-20 px-8 bg-[#08101e] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(rgba(26,154,214,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,154,214,0.03) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1A9AD6]" />
            <span className="text-[10px] font-bold text-[#1A9AD6] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Výsledky práce</span>
          </div>
          <h2 className="text-[36px] font-black tracking-[-1px] text-white mb-3">Pred a po podrezávaní</h2>
          <p className="text-[15px] text-white/50 font-[family-name:var(--font-inter)]">
            Potiahnite slider a porovnajte výsledok — reálne fotky od klientov
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#1A9AD6]/20 shadow-[0_32px_80px_rgba(0,0,0,0.6)] mb-6 cursor-ew-resize">
          <ReactCompareImage
            leftImage={BEFORE_PLACEHOLDER}
            rightImage={AFTER_PLACEHOLDER}
            leftImageLabel="PRED"
            rightImageLabel="PO"
            sliderLineColor="#ffffff"
            sliderLineWidth={2}
            handle={
              <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg text-[#0d1626] font-black text-lg select-none">
                ⇔
              </div>
            }
          />
        </div>

        <p className="text-center text-[13px] text-white/35 font-[family-name:var(--font-inter)] mb-8">
          ← Potiahnite slider myšou alebo prstom → &nbsp;|&nbsp;{' '}
          <span className="text-[#1A9AD6]">Reálne fotky z realizácií</span>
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
