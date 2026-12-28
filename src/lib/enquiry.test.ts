import { describe, expect, test } from 'vitest'
import { buildEnquiryLink, EMPTY_ENQUIRY, MAX_SPECIFICATION_LENGTH, validateEnquiry, type Enquiry } from './enquiry'

const completeEnquiry: Enquiry = {
  name: 'Amina Okello',
  organisation: 'Okello & Sons',
  email: 'amina@example.com',
  region: 'East Africa',
  interest: 'Battery storage',
  deliveryDate: '2027-03-01',
  specification: '1 MW site, two containers',
}

describe('validateEnquiry', () => {
  test('reports every required field when the form is empty', () => {
    expect(Object.keys(validateEnquiry(EMPTY_ENQUIRY))).toEqual(['name', 'email', 'region', 'interest', 'specification'])
  })

  test('accepts a complete enquiry', () => {
    expect(validateEnquiry(completeEnquiry)).toEqual({})
  })

  test.each(['amina', 'amina@', 'amina@example', 'a b@example.com'])('rejects the malformed address %s', (email) => {
    expect(validateEnquiry({ ...completeEnquiry, email })).toHaveProperty('email')
  })
})

describe('buildEnquiryLink', () => {
  test('encodes user text so that it cannot add mail headers', () => {
    const link = buildEnquiryLink('sales@example.com', { ...completeEnquiry, organisation: 'X&bcc=evil@example.com' })
    const query = new URLSearchParams(link.split('?')[1])
    expect([...query.keys()]).toEqual(['subject', 'body'])
    expect(query.get('body')).toContain('Organisation: X&bcc=evil@example.com')
  })

  test('limits the specification length', () => {
    const link = buildEnquiryLink('sales@example.com', { ...completeEnquiry, specification: 'z'.repeat(5000) })
    expect(link.match(/z/g)).toHaveLength(MAX_SPECIFICATION_LENGTH)
  })
})
