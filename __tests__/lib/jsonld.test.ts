import { describe, it, expect } from 'vitest'
import { buildLocalBusiness, buildFAQPage, buildHowTo, buildService } from '@/lib/jsonld'

describe('buildLocalBusiness', () => {
  it('returns correct @type', () => {
    const schema = buildLocalBusiness()
    expect(schema['@type']).toBe('LocalBusiness')
  })
  it('includes telephone', () => {
    const schema = buildLocalBusiness()
    expect(schema.telephone).toBeDefined()
  })
  it('includes areaServed with 5 regions', () => {
    const schema = buildLocalBusiness()
    expect(schema.areaServed).toHaveLength(5)
  })
})

describe('buildFAQPage', () => {
  const faqs = [{ q: 'Otázka?', a: 'Odpoveď.' }]
  it('returns FAQPage type', () => {
    expect(buildFAQPage(faqs)['@type']).toBe('FAQPage')
  })
  it('maps questions to mainEntity', () => {
    const schema = buildFAQPage(faqs)
    expect(schema.mainEntity[0].name).toBe('Otázka?')
    expect(schema.mainEntity[0].acceptedAnswer.text).toBe('Odpoveď.')
  })
})

describe('buildHowTo', () => {
  it('returns HowTo type', () => {
    expect(buildHowTo()['@type']).toBe('HowTo')
  })
  it('has 4 steps', () => {
    expect(buildHowTo().step).toHaveLength(4)
  })
})

describe('buildService', () => {
  it('returns Service type', () => {
    expect(buildService()['@type']).toBe('Service')
  })
  it('includes provider reference', () => {
    expect(buildService().provider).toBeDefined()
  })
})
