import { describe, it, expect } from 'vitest'
import { contactSchema } from '@/lib/contact'

describe('contactSchema', () => {
  it('validates correct data', () => {
    const result = contactSchema.safeParse({
      name: 'Ján Novák',
      phone: '+421900000000',
      address: 'Hlavná 1, Topoľčany',
      email: 'jan@email.sk',
      message: 'Mám vlhkú pivnicu.',
    })
    expect(result.success).toBe(true)
  })

  it('rejects missing name', () => {
    const result = contactSchema.safeParse({ phone: '+421900000000', address: 'x' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain('name')
  })

  it('rejects missing phone', () => {
    const result = contactSchema.safeParse({ name: 'Ján', address: 'x' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain('phone')
  })

  it('rejects missing address', () => {
    const result = contactSchema.safeParse({ name: 'Ján', phone: '+421900000000' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain('address')
  })

  it('accepts empty optional fields', () => {
    const result = contactSchema.safeParse({
      name: 'Ján', phone: '+421900000000', address: 'x'
    })
    expect(result.success).toBe(true)
  })
})
