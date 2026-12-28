import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { ENQUIRY_EMAIL, INTEREST_OPTIONS, REGION_OPTIONS } from '../content/contact'
import {
  buildEnquiryLink,
  EMPTY_ENQUIRY,
  MAX_SPECIFICATION_LENGTH,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from '../lib/enquiry'

interface FieldProps {
  readonly id: keyof Enquiry
  readonly label: string
  readonly error?: string
  readonly isWide?: boolean
  readonly children: ReactNode
}

function Field({ id, label, error, isWide = false, children }: FieldProps) {
  return (
    <div className={isWide ? 'field field-wide' : 'field'}>
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  )
}

export function QuoteForm() {
  const [enquiry, setEnquiry] = useState<Enquiry>(EMPTY_ENQUIRY)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [isPrepared, setIsPrepared] = useState(false)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setEnquiry((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setIsPrepared(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateEnquiry(enquiry)
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }
    setIsPrepared(true)
    window.location.href = buildEnquiryLink(ENQUIRY_EMAIL, enquiry)
  }

  const bind = (id: keyof Enquiry) => ({
    id,
    name: id,
    value: enquiry[id],
    onChange: handleChange,
    className: 'field-input',
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
  })

  return (
    <form className="quote-form" noValidate onSubmit={handleSubmit}>
      <Field id="name" label="Name" error={errors.name}>
        <input {...bind('name')} type="text" autoComplete="name" />
      </Field>
      <Field id="organisation" label="Organisation (optional)">
        <input {...bind('organisation')} type="text" autoComplete="organization" />
      </Field>
      <Field id="email" label="Email address" error={errors.email}>
        <input {...bind('email')} type="email" autoComplete="email" />
      </Field>
      <Field id="deliveryDate" label="Target delivery date (optional)">
        <input {...bind('deliveryDate')} type="date" />
      </Field>
      <Field id="region" label="Delivery region" error={errors.region}>
        <select {...bind('region')}>
          <option value="">Select a region</option>
          {REGION_OPTIONS.map((option) => <option key={option}>{option}</option>)}
        </select>
      </Field>
      <Field id="interest" label="Requirement" error={errors.interest}>
        <select {...bind('interest')}>
          <option value="">Select a requirement</option>
          {INTEREST_OPTIONS.map((option) => <option key={option}>{option}</option>)}
        </select>
      </Field>
      <Field id="specification" label="Project specification and volumes" error={errors.specification} isWide>
        <textarea {...bind('specification')} rows={5} maxLength={MAX_SPECIFICATION_LENGTH} />
      </Field>
      <div className="field-wide form-actions">
        <button type="submit" className="button button-black">Prepare my enquiry</button>
        <p className="form-note" role="status">
          {isPrepared
            ? `Your email application should now be open. If not, write to ${ENQUIRY_EMAIL}.`
            : 'This opens a completed email, ready for you to review and send.'}
        </p>
      </div>
    </form>
  )
}
