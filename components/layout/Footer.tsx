const TEL = '+421 900 000 000'

const REGIONS = ['Topoľčany', 'Partizánske', 'Trenčín', 'Bánovce n/B', 'Nitra']
const SERVICES = ['Podrezávanie domov', 'Hydroizolácia základov', 'Hydroizolácia pivníc', 'Sanácia vlhkých stien']
const INFO = ['Ako to funguje', 'Realizácie', 'Časté otázky', 'Kontakt']

export default function Footer() {
  return (
    <footer className="bg-[#030710] border-t border-white/5 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#1A9AD6] flex items-center justify-center font-black text-white text-xs">AK</div>
              <span className="font-black text-white">AK Hydroizol</span>
            </div>
            <p className="text-[12px] text-white/30 leading-relaxed mb-4 font-[family-name:var(--font-inter)]">
              Špecialisti na podrezávanie a hydroizoláciu základov existujúcich stavieb od roku 2004. Pôsobíme v regiónoch Topoľčany, Partizánske, Trenčín, Bánovce a Nitra.
            </p>
            <a href={`tel:${TEL.replace(/\s/g, '')}`} className="text-[18px] font-black text-[#F5A623]">{TEL}</a>
          </div>

          {/* Columns */}
          {[
            { title: 'Služby', items: SERVICES },
            { title: 'Regióny', items: REGIONS },
            { title: 'Informácie', items: INFO },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-4 font-[family-name:var(--font-inter)]">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[13px] text-white/35 hover:text-white/70 transition-colors font-[family-name:var(--font-inter)]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[11px] text-white/20 font-[family-name:var(--font-inter)]">
            © 2025 AK Hydroizol · IČO: XXXXXXXX · Topoľčany
          </p>
          <div className="flex gap-5">
            {['Ochrana súkromia', 'GDPR', 'Cookies'].map((l) => (
              <a key={l} href="#" className="text-[11px] text-white/20 hover:text-white/50 transition-colors font-[family-name:var(--font-inter)]">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
