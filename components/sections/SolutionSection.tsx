const BENEFITS = [
  'Trvalé riešenie — nie dočasná náplasť',
  'Bez búrania stien alebo podláh',
  'Hotovo za 1–3 dni podľa veľkosti domu',
  '10-ročná záruka na prácu',
  'Funguje na tehlovom aj kamennom murive',
]

export default function SolutionSection() {
  return (
    <section id="solution" className="py-20 px-8 bg-gradient-to-b from-[#060a14] via-[#071220] to-[#060a14] relative overflow-hidden">
      <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[400px] rounded-full bg-[#1A9AD6]/7 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div className="bg-gradient-to-br from-[#0a1f2e] to-[#0d2440] border border-[#1A9AD6]/15 rounded-2xl p-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl bg-gradient-to-r from-[#1A9AD6] to-[#0d6d9e]" />
          <p className="text-[13px] font-bold text-[#1A9AD6] mb-5 tracking-wide">🔬 Ako funguje podrezávanie</p>
          <svg viewBox="0 0 400 220" className="w-full mb-4" aria-label="Diagram podrezávania muriva">
            <rect x="0" y="160" width="400" height="60" fill="#1a4d1a" opacity="0.5" />
            <rect x="60" y="120" width="280" height="40" fill="#6b5230" opacity="0.6" />
            <rect x="100" y="40" width="200" height="80" fill="#8b7355" opacity="0.5" />
            <line x1="60" y1="120" x2="340" y2="120" stroke="#F5A623" strokeWidth="3" strokeDasharray="8,4" />
            <text x="200" y="112" textAnchor="middle" fill="#F5A623" fontSize="11" fontWeight="bold">— Hydroizolačná fólia —</text>
            <text x="30" y="180" fill="#1A9AD6" fontSize="20">💧</text>
            <text x="20" y="198" fill="rgba(255,255,255,0.3)" fontSize="9">vlhkosť</text>
          </svg>
          <p className="text-[11px] text-white/40 text-center leading-relaxed font-[family-name:var(--font-inter)]">
            Mechanický rez v murive → vloženie hydroizolačnej fólie → trvalá bariéra
          </p>
        </div>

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
