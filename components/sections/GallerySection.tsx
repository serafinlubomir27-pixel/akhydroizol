const PLACEHOLDER_COUNT = 8

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 px-8 bg-[#060a14]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Realizácie</span>
          </div>
          <h2 className="text-[34px] font-black tracking-[-1px] text-white mb-3">Naše realizácie</h2>
          <p className="text-[15px] text-white/40 font-[family-name:var(--font-inter)]">Reálne fotky z dokončených zákaziek — klient dodá fotografie</p>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
            <div
              key={i}
              className="break-inside-avoid border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center text-center p-8"
              style={{ height: i % 3 === 0 ? 200 : i % 3 === 1 ? 160 : 240 }}
            >
              <div>
                <div className="text-3xl mb-2 opacity-20">📷</div>
                <p className="text-[11px] text-white/20 font-[family-name:var(--font-inter)] uppercase tracking-wide">Foto {i + 1}</p>
                <p className="text-[10px] text-white/15 font-[family-name:var(--font-inter)]">Klient dodá</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-6 text-[12px] text-white/20 font-[family-name:var(--font-inter)]">
          Po dodaní fotiek: nahradiť placeholder za react-photo-album + yet-another-react-lightbox
        </p>
      </div>
    </section>
  )
}
