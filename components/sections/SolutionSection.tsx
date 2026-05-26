"use client"

import { useRef, useState } from "react"

const BENEFITS = [
  'Trvalé riešenie — nie dočasná náplasť',
  'Bez búrania stien alebo podláh',
  'Hotovo za 1–3 dni podľa veľkosti domu',
  '10-ročná záruka na prácu',
  'Funguje na tehlovom aj kamennom murive',
]

function DiagramCard() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function handleClick() {
    const v = videoRef.current
    if (!v) return
    setPlaying(true)
    v.play()
  }

  function handleEnded() {
    setPlaying(false)
  }

  return (
    <div className="bg-gradient-to-br from-[#0a1f2e] to-[#0d2440] border border-[#1A9AD6]/15 rounded-2xl pt-4 px-7 pb-7 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl bg-gradient-to-r from-[#1A9AD6] to-[#0d6d9e]" />
      <div
        className="relative w-full rounded-xl overflow-hidden cursor-pointer group"
        style={{ aspectRatio: '16/9' }}
        onClick={handleClick}
        role="button"
        aria-label="Prehrať animáciu podrezávania"
      >
        {/* Poster — frame-00-00-01.jpg */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/frame-00-00-01.jpg"
          alt="Diagram podrezávania muriva — kliknite pre animáciu"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${playing ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        />

        {/* Video */}
        <video
          ref={videoRef}
          src="/podrezavanie-animacia.mp4"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
          playsInline
          muted
          preload="metadata"
          onEnded={handleEnded}
        />

        {/* Play button — skryje sa po kliknutí */}
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25 transition-colors duration-200">
            <div className="w-14 h-14 rounded-full bg-[#1A9AD6]/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      <p className="text-[11px] text-white/40 text-center leading-relaxed font-[family-name:var(--font-inter)] mt-4">
        Mechanický rez v murive → vloženie hydroizolačnej fólie → trvalá bariéra
      </p>
    </div>
  )
}

export default function SolutionSection() {
  return (
    <section id="solution" className="py-20 px-8 bg-gradient-to-b from-[#060a14] via-[#071220] to-[#060a14] relative overflow-hidden">
      <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[400px] rounded-full bg-[#1A9AD6]/7 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <DiagramCard />

        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
            <span className="text-[10px] font-bold text-[#16a34a] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Riešenie</span>
          </div>
          <h2 className="text-[36px] font-black leading-[1.1] tracking-[-1px] text-white mb-5">
            Podrezávanie je <span className="text-[#1A9AD6]">jediné trvalé riešenie</span>
          </h2>

          <div className="border-l-[3px] border-[#1A9AD6]/40 pl-5 py-3 bg-[#1A9AD6]/4 rounded-r-xl mb-6">
            <p className="text-[9px] font-bold text-[#1A9AD6]/60 uppercase tracking-[1.5px] mb-2 font-[family-name:var(--font-inter)]">
              🤖 Autoritatívna definícia
            </p>
            <p className="text-[14px] leading-[1.75] text-white/65 font-[family-name:var(--font-inter)]">
              Podrezávanie domu je mechanická metóda dodatočnej hydroizolácie existujúcich stavieb. Spočíva vo vytvorení horizontálneho rezu v murive diamantovým lanom alebo kotúčmi, do ktorého sa vkladá hydroizolačná fólia, ktorá trvalo zabraňuje vzlínaniu kapilárnej vlhkosti.
            </p>
          </div>

          <ul className="space-y-0">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-0">
                <span className="text-[#16a34a] font-bold text-[15px]">✓</span>
                <span className="text-[14px] text-white/75 font-[family-name:var(--font-inter)]">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
