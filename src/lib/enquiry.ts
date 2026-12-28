export interface Enquiry {
  readonly name: string
  readonly organisation: string
  readonly email: string
  readonly region: string
  readonly interest: string
  readonly deliveryDate: string
  readonly specification: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const EMPTY_ENQUIRY: Enquiry = {
  name: '',
  organisation: '',
  email: '',
  region: '',
  interest: '',
  deliveryDate: '',
  specification: '',
}

// Some mail clients truncate mailto links beyond roughly 2,000 characters.
export const MAX_SPECIFICATION_LENGTH = 1000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  return {
    ...(!enquiry.name.trim() && { name: 'Enter your name.' }),
    ...(!EMAIL_PATTERN.test(enquiry.email.trim()) && { email: 'Enter an email address, such as name@company.com.' }),
    ...(!enquiry.region && { region: 'Select the delivery region.' }),
    ...(!enquiry.interest && { interest: 'Select what you need.' }),
    ...(!enquiry.specification.trim() && { specification: 'Describe the project and the volumes required.' }),
  }
}

/** Builds a mailto link so that the enquiry can be sent without a server. */
export function buildEnquiryLink(recipient: string, enquiry: Enquiry): string {
  const sender = enquiry.organisation.trim() || enquiry.name.trim()
  const subject = `Quotation request: ${enquiry.interest}, ${sender}`
  const body = [
    `Name: ${enquiry.name.trim()}`,
    `Organisation: ${enquiry.organisation.trim() || 'Not given'}`,
    `Email: ${enquiry.email.trim()}`,
    `Delivery region: ${enquiry.region}`,
    `Requirement: ${enquiry.interest}`,
    `Target delivery date: ${enquiry.deliveryDate || 'Not given'}`,
    '',
    enquiry.specification.trim().slice(0, MAX_SPECIFICATION_LENGTH),
  ].join('\r\n')

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
