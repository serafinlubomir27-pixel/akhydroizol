import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Meno je povinné'),
  phone: z.string().min(9, 'Telefón je povinný'),
  address: z.string().min(1, 'Adresa je povinná'),
  email: z.string().email('Neplatný email').optional().or(z.literal('')),
  message: z.string().optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>
