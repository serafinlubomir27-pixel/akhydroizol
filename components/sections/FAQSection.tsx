'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { buildFAQPage } from '@/lib/jsonld'

const FAQ_ITEMS = [
  {
    q: 'Čo je podrezávanie domu a ako funguje?',
    a: 'Podrezávanie domu je mechanická metóda dodatočnej hydroizolácie existujúcich stavieb. Diamantovým lanom alebo kotúčmi vytvoríme horizontálny rez v murive, do ktorého vložíme hydroizolačnú fóliu. Táto fólia trvalo zabraňuje vzlínaniu kapilárnej vlhkosti zo základov do stien. Výsledkom je trvalé suché murivo — nie dočasná náplasť. Metóda je overená desaťročiami a je odporúčaná aj stavebníckymi inšpekciami.',
  },
  {
    q: 'Koľko stojí podrezávanie domu?',
    a: 'Cena závisí od dĺžky muriva, hrúbky stien a typu materiálu. Pre bežný rodinný dom s obvodom 40 metrov sa cena pohybuje od 2 000 do 5 000 €. Presnú cenovú ponuku dostanete po bezplatnej obhliadke na mieste — žiadne skryté poplatky, žiadne prekvapenia. Obhliadka je zadarmo a bez záväzkov.',
  },
  {
    q: 'Ako dlho trvá podrezávanie?',
    a: 'Pre bežný rodinný dom trvajú práce 1 až 3 pracovné dni. Závisí to od dĺžky muriva a hrúbky stien. Väčšie domy alebo zložitejšie múry môžu trvať dlhšie. Počas prác je dom plne obývateľný — nepotrebujete sa vysťahovať.',
  },
  {
    q: 'Musím vysťahovať dom počas prác?',
    a: 'Nie. Podrezávanie prebieha z exteriéru alebo suterénu a dom zostáva počas celej realizácie obývateľný. Práce sú síce hlučné (vrtanie a rezanie), ale nevyžadujú vypratanie nábytku ani presťahovanie. Mierne obmedzenie prístupu do oblasti práce trvá len počas aktívnej fázy rezania.',
  },
  {
    q: 'Na aké typy stavieb je podrezávanie vhodné?',
    a: 'Podrezávanie je vhodné pre tehlové, kamenné aj zmiešané murivo. Funguje na rodinných domoch, bytových domoch, historických stavbách aj priemyselných budovách. Nie je vhodné pre monolitické betónové konštrukcie. Typ muriva určíme pri bezplatnej obhliadke.',
  },
  {
    q: 'Aká je záruka na podrezávanie?',
    a: 'Na každú realizáciu poskytujeme 10-ročnú písomnú záruku. Záruka je doložená zmluvou — nie len ústnym sľubom. Zahŕňa tesnotu hydroizolačnej fólie a správnosť realizácie. V prípade akejkoľvek reklamácie reagujeme do 48 hodín.',
  },
  {
    q: 'V akých regiónoch pôsobíte?',
    a: 'Pôsobíme v regiónoch Topoľčany, Partizánske, Bánovce nad Bebravou, Trenčín a Nitra. Na obhliadku prídem osobne do 24 hodín od dohody. Ak ste z iného regiónu, kontaktujte nás — pre väčšie zákazky vieme dojednať výjazd aj ďalej.',
  },
  {
    q: 'Aký je rozdiel medzi podrezávaním a injektážou?',
    a: 'Podrezávanie je mechanická metóda — fyzicky vkladáme fóliu do muriva. Injektáž (chemická hydroizolácia) vstrekuje chemické látky do muriva. Podrezávanie je spoľahlivejšie a dlhodobejšie — fólia je fyzická bariéra, ktorá sa nedegraduje. Injektáž je lacnejšia, ale menej trvanlivá a závisí od poréznosti muriva. Odporúčame podrezávanie ako trvalé riešenie.',
  },
  {
    q: 'Čo keď mám vlhký suterén — pomôže podrezávanie?',
    a: 'Závisí od príčiny vlhkosti. Ak je príčinou vzlínajúca kapilárna vlhkosť zo základov, podrezávanie je ideálne riešenie. Ak ide o tlakovú vodu (napr. podzemná voda pri suteréne), potrebujete iný typ hydroizolácie. Príčinu určíme pri bezplatnej obhliadke a navrhneme správne riešenie.',
  },
  {
    q: 'Ako sa objednám na obhliadku?',
    a: 'Zavolajte nám na +421 900 000 000 alebo vyplňte formulár na tejto stránke. Ozveme sa do 24 hodín a dohodneme termín obhliadky. Obhliadka je bezplatná, trvá cca 30–60 minút a na jej konci dostanete konkrétnu cenovú ponuku.',
  },
]

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  const faqSchema = buildFAQPage(FAQ_ITEMS.map((f) => ({ q: f.q, a: f.a })))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section id="faq" className="py-20 px-8 bg-gradient-to-b from-[#060a14] via-[#080e1c] to-[#060a14] relative overflow-hidden">
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full bg-[#7c3aed]/6 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-[300px_1fr] gap-16 relative z-10">
        {/* Vľavo */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
            <span className="text-[10px] font-bold text-[#7c3aed] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Časté otázky</span>
          </div>
          <h2 className="text-[36px] font-black leading-[1.1] tracking-[-1px] text-white mb-4">
            Odpovede na vaše otázky
          </h2>
          <p className="text-[14px] text-white/45 font-[family-name:var(--font-inter)] leading-relaxed mb-6">
            Každá odpoveď je napísaná tak, aby vám skutočne pomohla — konkrétne, bez zbytočného žargónu.
          </p>
          <div className="bg-[#7c3aed]/6 border border-[#7c3aed]/15 rounded-xl p-4">
            <p className="text-[12px] text-white/35 font-[family-name:var(--font-inter)] leading-relaxed">
              <strong className="text-[#7c3aed]/80">SEO & AI:</strong> Otázky a odpovede sú súčasťou FAQPage JSON-LD schémy — ChatGPT, Perplexity a Google AI Overviews ich priamo citujú.
            </p>
          </div>
        </div>

        {/* Vpravo — akordeon */}
        <div className="space-y-2">
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`border rounded-xl overflow-hidden transition-colors ${
                open === i ? 'border-[#7c3aed]/25 bg-[#7c3aed]/3' : 'border-white/6 bg-white/2'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                aria-expanded={open === i}
              >
                <span className={`text-[14px] font-bold leading-snug ${open === i ? 'text-white' : 'text-white/85'} font-[family-name:var(--font-heading)]`}>
                  {item.q}
                </span>
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] shrink-0 transition-transform ${open === i ? 'bg-[#7c3aed]/20 rotate-180' : 'bg-white/5'}`}>
                  ▼
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pt-1 border-t border-white/4">
                      <p className="text-[13px] leading-[1.75] text-white/50 font-[family-name:var(--font-inter)]">
                        {item.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* CTA */}
          <div className="mt-4 p-5 bg-[#7c3aed]/5 border border-[#7c3aed]/12 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <p className="text-[14px] text-white/50 flex-1 font-[family-name:var(--font-inter)]">
              Nenašli ste odpoveď?{' '}
              <strong className="text-[#c4b5fd]">Náš AI asistent</strong> odpovedá na ľubovoľné otázky — aj o polnoci.
            </p>
            <button
              onClick={() => document.getElementById('chat-trigger')?.click()}
              className="shrink-0 bg-[#7c3aed]/20 border border-[#7c3aed]/30 text-[#c4b5fd] px-4 py-2.5 rounded-lg text-[13px] font-bold"
            >
              🤖 Spýtať sa AI asistenta
            </button>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
