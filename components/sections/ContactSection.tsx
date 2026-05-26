'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { contactSchema, type ContactFormData } from '@/lib/contact'
import { sendContactEmail } from '@/lib/contact-action'

const TEL = '+421 900 000 000'
const REGIONS = ['Topoľčany', 'Partizánske', 'Bánovce n/B', 'Trenčín', 'Nitra']

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('sending')
    const result = await sendContactEmail(data)
    if (result.success) { setStatus('ok'); reset() }
    else setStatus('err')
  }

  return (
    <section id="contact" className="py-20 px-8 bg-gradient-to-br from-[#0a0f1e] to-[#0f1a2e] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1A9AD6] to-[#F5A623]" />
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

        {/* Kontaktné info */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
            <span className="text-[10px] font-bold text-[#F5A623] uppercase tracking-[2.5px] font-[family-name:var(--font-inter)]">Kontakt</span>
          </div>
          <h2 className="text-[36px] font-black tracking-[-1px] text-white mb-2">Začnite bezplatnou obhliadkou</h2>
          <p className="text-[14px] text-white/45 font-[family-name:var(--font-inter)] mb-8">Zavolajte, napíšte alebo vyplňte formulár — ozveme sa do 24 hodín</p>

          <div className="flex items-center gap-4 p-5 bg-[#F5A623]/7 border border-[#F5A623]/20 rounded-2xl mb-6">
            <span className="text-3xl">📞</span>
            <div className="flex-1">
              <div className="text-[10px] text-white/35 font-[family-name:var(--font-inter)] mb-0.5">Zavolajte priamo</div>
              <a href={`tel:${TEL.replace(/\s/g, '')}`} className="text-[28px] font-black text-[#F5A623]">{TEL}</a>
            </div>
            <a href={`tel:${TEL.replace(/\s/g, '')}`}
              className="shrink-0 bg-[#F5A623] text-[#0d1626] px-4 py-2.5 rounded-xl text-[13px] font-black">
              Zavolať
            </a>
          </div>

          {[
            { icon: '📧', title: 'info@akhydroizol.sk', sub: 'Odpovieme do 24 hodín' },
            { icon: '📍', title: 'Topoľčany / Partizánske', sub: 'Pôsobíme po celom regióne' },
            { icon: '🕐', title: 'Po–Pia: 7:00 – 18:00', sub: 'AI asistent dostupný 24/7' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3 mb-4 last:mb-0">
              <span className="text-[18px] w-9 text-center">{item.icon}</span>
              <div>
                <div className="text-[14px] font-bold text-white/85">{item.title}</div>
                <div className="text-[12px] text-white/40 font-[family-name:var(--font-inter)]">{item.sub}</div>
              </div>
            </div>
          ))}

          <div className="mt-6 bg-gradient-to-br from-[#0d1a2e] to-[#1a2d44] border border-[#1A9AD6]/20 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#1A9AD6]/10 text-[12px] font-bold text-[#1A9AD6] font-[family-name:var(--font-inter)]">
              📍 Oblasti pôsobenia
            </div>
            <div className="p-5 flex flex-wrap gap-2 justify-center">
              {REGIONS.map((r) => (
                <span key={r} className="px-3 py-1.5 bg-[#1A9AD6]/12 text-[#7dd3fc] text-[11px] rounded-full font-[family-name:var(--font-inter)]">{r}</span>
              ))}
            </div>
            <p className="text-center pb-4 text-[10px] text-white/15 font-[family-name:var(--font-inter)]">
              Nahradiť Google Maps embedom po spustení
            </p>
          </div>
        </div>

        {/* Formulár */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {status === 'ok' && (
            <div className="p-4 bg-[#16a34a]/15 border border-[#16a34a]/30 rounded-xl text-[14px] text-[#86efac] font-[family-name:var(--font-inter)]">
              ✅ Ďakujeme! Ozveme sa do 24 hodín.
            </div>
          )}
          {status === 'err' && (
            <div className="p-4 bg-[#dc2626]/15 border border-[#dc2626]/30 rounded-xl text-[14px] text-[#fca5a5] font-[family-name:var(--font-inter)]">
              ❌ Odoslanie zlyhalo. Zavolajte nám priamo.
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-white/40 uppercase tracking-widest mb-2 font-[family-name:var(--font-inter)]">Meno a priezvisko</label>
            <input {...register('name')} placeholder="Ján Novák"
              className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-[14px] text-white/60 placeholder:text-white/20 font-[family-name:var(--font-inter)] focus:outline-none focus:border-[#1A9AD6]/40" />
            {errors.name && <p className="text-[12px] text-[#fca5a5] mt-1">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-white/40 uppercase tracking-widest mb-2 font-[family-name:var(--font-inter)]">Telefón *</label>
              <input {...register('phone')} placeholder="+421 9XX XXX XXX"
                className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-[14px] text-white/60 placeholder:text-white/20 font-[family-name:var(--font-inter)] focus:outline-none focus:border-[#1A9AD6]/40" />
              {errors.phone && <p className="text-[12px] text-[#fca5a5] mt-1">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-bold text-white/40 uppercase tracking-widest mb-2 font-[family-name:var(--font-inter)]">E-mail (voliteľné)</label>
              <input {...register('email')} placeholder="jan@email.sk"
                className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-[14px] text-white/60 placeholder:text-white/20 font-[family-name:var(--font-inter)] focus:outline-none focus:border-[#1A9AD6]/40" />
              {errors.email && <p className="text-[12px] text-[#fca5a5] mt-1">{errors.email?.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white/40 uppercase tracking-widest mb-2 font-[family-name:var(--font-inter)]">Adresa nehnuteľnosti *</label>
            <input {...register('address')} placeholder="Ul. Novák 1, Topoľčany"
              className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-[14px] text-white/60 placeholder:text-white/20 font-[family-name:var(--font-inter)] focus:outline-none focus:border-[#1A9AD6]/40" />
            {errors.address && <p className="text-[12px] text-[#fca5a5] mt-1">{errors.address.message}</p>}
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white/40 uppercase tracking-widest mb-2 font-[family-name:var(--font-inter)]">Opíšte problém</label>
            <textarea {...register('message')} placeholder="Vlhkosť v suteréne, mokré steny, plesne..." rows={3}
              className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-[14px] text-white/60 placeholder:text-white/20 font-[family-name:var(--font-inter)] resize-none focus:outline-none focus:border-[#1A9AD6]/40" />
          </div>

          <button type="submit" disabled={status === 'sending'}
            className="w-full bg-[#1A9AD6] text-white py-4 rounded-xl text-[15px] font-bold disabled:opacity-60 transition-opacity">
            {status === 'sending' ? 'Odosielam...' : 'Odoslať požiadavku o obhliadku →'}
          </button>

          <p className="text-[11px] text-white/20 text-center font-[family-name:var(--font-inter)]">
            Odoslaním súhlasíte so spracovaním osobných údajov. Vaše dáta nikdy nepredávame.
          </p>
        </form>
      </div>
    </section>
  )
}
