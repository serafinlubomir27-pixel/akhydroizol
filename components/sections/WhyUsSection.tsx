const TEL = '+421 900 000 000'

const CARDS = [
  { icon: '🏅', title: '20 rokov len hydroizolácia', desc: 'Podrezávanie je náš jediný odbor od roku 2004. Žiadne odbočky, žiadne experimenty — len jedna vec robená dokonale.', highlight: '500+ spokojných klientov', color: 'blue' },
  { icon: '🛡️', title: '10-ročná písomná záruka', desc: 'Každá realizácia je podložená písomnou zárukou na 10 rokov. Nie sľub ústne — dokument, ktorý môžete uplatniť.', highlight: 'Záruka vždy písomne', color: 'gold' },
  { icon: '📍', title: 'Miestny expert, nie agentúra', desc: 'Sme lokálna firma z regiónu Topoľčany. Poznáme miestne podmienky a môžeme prísť na obhliadku do 24 hodín.', highlight: 'Topoľčany · Partizánske · Trenčín', color: 'green' },
  { icon: '🤖', title: 'AI poradca 24/7', desc: 'Prvá firma v regióne s AI asistentom priamo na webe. Opýtajte sa kedykoľvek — okamžitá odpoveď, aj o polnoci.', highlight: 'Unikátny diferenciátor', color: 'blue' },
  { icon: '⚡', title: 'Bez búrania, do 3 dní', desc: 'Diamantové lano reže čisto, práce sú hotové za 1–3 dni a dom zostáva obývateľný počas celej realizácie.', highlight: 'Minimálny zásah do domu', color: 'gold' },
  { icon: '💰', title: 'Transparentná cena', desc: 'Cenovú ponuku dostanete po obhliadke — konkrétna suma, bez prekvapení. Obhliadka a konzultácia sú zadarmo.', highlight: 'Obhliadka zadarmo', color: 'green' },
]

const TOP: Record<string, string> = {
  blue: 'bg-[#1A9AD6]',
  gold: 'bg-[#F5A623]',
  green: 'bg-[#16a34a]',
}
const ICON_BG: Record<string, string> = {
  blue: 'bg-[#1A9AD6]/12',
  gold: 'bg-[#F5A623]/12',
  green: 'bg-[#16a34a]/12',
}
const HIGHLIGHT_COLOR: Record<string, string> = {
  blue: 'text-[#1A9AD6]',
  gold: 'text-[#F5A623]',
  green: 'text-[#4ade80]',
}

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 px-8 bg-[#07101f]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
            <span className="text-[10px] font-bold text-[#F5A623] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Prečo my</span>
          </div>
          <h2 className="text-[36px] font-black tracking-[-1px] text-white mb-3">Prečo si vybrať AK Hydroizol?</h2>
          <p className="text-[15px] text-white/40 font-[family-name:var(--font-inter)]">
            Nie sme generická stavebná firma — sme špecialisti na jeden problém, ktorý riešime dokonale
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {CARDS.map((c) => (
            <div key={c.title} className="relative bg-gradient-to-br from-[#0d1626] to-[#111e33] border border-white/6 rounded-2xl p-7 hover:border-[#1A9AD6]/25 transition-colors">
              <div className={`absolute top-0 left-6 right-6 h-[2px] rounded-b-sm ${TOP[c.color]}`} />
              <div className={`w-13 h-13 rounded-[14px] ${ICON_BG[c.color]} flex items-center justify-center text-2xl mb-4`}>
                {c.icon}
              </div>
              <h3 className="text-[17px] font-black text-white mb-2">{c.title}</h3>
              <p className="text-[13px] text-white/50 leading-relaxed font-[family-name:var(--font-inter)] mb-3">{c.desc}</p>
              <span className={`text-[11px] font-bold ${HIGHLIGHT_COLOR[c.color]} font-[family-name:var(--font-inter)]`}>
                → {c.highlight}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#0f2040] to-[#132840] border border-[#1A9AD6]/20 rounded-2xl p-7 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-[20px] font-black text-white mb-1">Presvedčení? Dajte nám vedieť.</h3>
            <p className="text-[14px] text-white/50 font-[family-name:var(--font-inter)]">Bezplatná obhliadka do 24 hodín — bez záväzkov, bez skrytých poplatkov</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a href="#contact" className="bg-[#1A9AD6] text-white px-7 py-3.5 rounded-xl text-[14px] font-bold whitespace-nowrap">
              Získať bezplatnú ponuku
            </a>
            <div className="text-right">
              <span className="block text-[10px] text-white/35 font-[family-name:var(--font-inter)]">alebo zavolajte</span>
              <a href={`tel:${TEL.replace(/\s/g, '')}`} className="text-[17px] font-black text-[#F5A623]">{TEL}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
