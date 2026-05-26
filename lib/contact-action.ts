'use server'
import { Resend } from 'resend'
import { contactSchema, type ContactFormData } from '@/lib/contact'

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  const parsed = contactSchema.safeParse(data)
  if (!parsed.success) return { success: false, error: 'Neplatné dáta formulára' }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { name, phone, address, email, message } = parsed.data

  try {
    await resend.emails.send({
      from: 'web@akhydroizol.sk',
      to: process.env.CONTACT_EMAIL ?? 'info@akhydroizol.sk',
      subject: `Nová požiadavka o obhliadku — ${name}`,
      html: `
        <h2>Nová požiadavka o obhliadku</h2>
        <p><strong>Meno:</strong> ${name}</p>
        <p><strong>Telefón:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email || '—'}</p>
        <p><strong>Adresa:</strong> ${address}</p>
        <p><strong>Správa:</strong> ${message || '—'}</p>
      `,
    })
    return { success: true }
  } catch (e) {
    console.error('Resend error:', e)
    return { success: false, error: 'Odoslanie zlyhalo. Skúste zavolať priamo.' }
  }
}
