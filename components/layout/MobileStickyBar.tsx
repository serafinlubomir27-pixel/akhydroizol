'use client'
const TEL = '+421 900 000 000'

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0d1626] border-t border-[#1A9AD6]/20 px-4 py-3 flex gap-3">
      <a href={`tel:${TEL.replace(/\s/g, '')}`}
        className="flex-1 bg-[#F5A623] text-[#0d1626] font-black text-[14px] py-3 rounded-xl text-center">
        📞 {TEL}
      </a>
      <a href="#contact"
        className="flex-1 bg-[#1A9AD6] text-white font-bold text-[14px] py-3 rounded-xl text-center">
        Získať ponuku
      </a>
    </div>
  )
}
