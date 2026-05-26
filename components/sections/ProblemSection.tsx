const SYMPTOMS = [
  {
    icon: '💧',
    title: 'Vlhké alebo mokré steny',
    desc: 'Voda preniká cez základy do muriva — viditeľné škvrny, olupujúca sa omietka a trvalá vlhkosť v interiéri.',
  },
  {
    icon: '🌿',
    title: 'Plesne a zatuchnutý zápach',
    desc: 'Vlhké prostredie je živnou pôdou pre plesne — zdravotné riziko pre celú rodinu, najmä deti a alergikov.',
  },
  {
    icon: '🔧',
    title: 'Praskajúce múry alebo podlahy',
    desc: 'Znak pohybu základov vplyvom zemnej vlhkosti — čím dlhšie čakáte, tým rozsiahlejšia a drahšia oprava.',
  },
]

export default function ProblemSection() {
  return (
    <section id="problem" className="py-20 px-8 bg-[#060a14] relative overflow-hidden">
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#dc2626]/6 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
            <span className="text-[10px] font-bold text-[#dc2626] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Váš problém</span>
          </div>
          <h2 className="text-[40px] font-black leading-[1.1] tracking-[-1.5px] text-white mb-5">
            Má váš dom <span className="text-[#dc2626]">vlhké steny</span> alebo praskajúce základy?
          </h2>
          <p className="text-[16px] leading-relaxed text-white/60 font-[family-name:var(--font-inter)] mb-8">
            Vlhkosť v základoch nie je len estetický problém. Bez riešenia ničí statiku domu, spôsobuje plesne a zvyšuje náklady na vykurovanie.
          </p>
          <ul className="space-y-3">
            {SYMPTOMS.map((s) => (
              <li key={s.title} className="flex gap-3 p-3 rounded-xl bg-[#dc2626]/6 border border-[#dc2626]/12">
                <span className="text-[18px] mt-0.5 shrink-0">{s.icon}</span>
                <div>
                  <strong className="block text-[13px] text-white mb-1">{s.title}</strong>
                  <span className="text-[13px] text-white/55 leading-relaxed font-[family-name:var(--font-inter)]">{s.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative bg-gradient-to-br from-[#1a0808] to-[#200e0e] border border-[#dc2626]/20 rounded-2xl p-8 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#dc2626] to-[#ef4444]" />
          <h3 className="text-[20px] font-black text-[#fca5a5] mb-3">⚠️ Prečo neotáľať?</h3>
          <p className="text-[14px] text-white/55 leading-relaxed font-[family-name:var(--font-inter)] mb-6">
            Vlhkosť v základoch je progresívny problém. Každý rok bez riešenia zvyšuje rozsah poškodenia — a cenu opravy.
          </p>
          {[
            { num: '3×', title: 'Drahšia oprava', desc: 'po 5 rokoch zanedbania oproti včasnej intervencii' },
            { num: '80%', title: 'Domov so suterénom', desc: 'v SR má problémy s vlhkosťou v základoch' },
            { num: '24h', title: 'Bezplatná obhliadka', desc: 'do 24 hodín — zistíme príčinu a navrhneme riešenie' },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-4 p-4 rounded-xl bg-[#dc2626]/8 mb-3 last:mb-0">
              <span className="text-[28px] font-black text-[#F5A623] shrink-0">{s.num}</span>
              <div>
                <strong className="block text-[13px] text-white/85 mb-0.5">{s.title}</strong>
                <span className="text-[12px] text-white/45 font-[family-name:var(--font-inter)]">{s.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
