import { useState } from 'react'
import Hero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import Toast from '../components/ui/Toast'
import { footerContent } from '../data/companyData'
import { submitInquiry } from '../firebase/inquiries'
import { inquiryTypes, validateContactForm } from '../utils/validation'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  inquiryType: '',
  message: '',
  consent: false,
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toast, setToast] = useState({ message: '', type: 'success' })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { errors: validationErrors, isValid, sanitized } = validateContactForm(form)
    if (!isValid) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    setToast({ message: '', type: 'success' })

    try {
      await submitInquiry(sanitized)
      setForm(initialForm)
      setErrors({})
      setToast({
        message: 'Thank you. Your inquiry has been submitted successfully.',
        type: 'success',
      })
    } catch (error) {
      console.error('Inquiry submission failed:', error)
      setToast({
        message: 'Something went wrong. Please try again or contact us directly.',
        type: 'error',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (field) =>
    `w-full rounded-md border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gold ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
    }`

  return (
    <>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      <Hero
        title="Contact Us"
        subtitle="Reach out for general inquiries, investment information, or partnership discussions."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <SectionHeading
                eyebrow="Get in Touch"
                title="Contact Information"
                subtitle="We welcome inquiries from investors, partners, and prospective clients."
                align="left"
              />
              <div className="space-y-4 text-sm text-muted">
                <div>
                  <p className="font-semibold text-forest">Registered Office</p>
                  <p className="mt-1">{footerContent.address}</p>
                </div>
                <div>
                  <p className="font-semibold text-forest">Email</p>
                  <a href={`mailto:${footerContent.email}`} className="mt-1 text-forest-light hover:text-gold">
                    {footerContent.email}
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-forest">Phone</p>
                  <p className="mt-1">{footerContent.phone}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <form
                onSubmit={handleSubmit}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
                noValidate
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-forest">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      className={inputClass('fullName')}
                      disabled={isSubmitting}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-forest">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass('email')}
                      disabled={isSubmitting}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-forest">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass('phone')}
                      disabled={isSubmitting}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="inquiryType" className="mb-2 block text-sm font-medium text-forest">
                      Inquiry Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleChange}
                      className={inputClass('inquiryType')}
                      disabled={isSubmitting}
                    >
                      <option value="">Select an option</option>
                      {inquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.inquiryType && (
                      <p className="mt-1 text-xs text-red-600">{errors.inquiryType}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-forest">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className={inputClass('message')}
                      disabled={isSubmitting}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-forest focus:ring-gold"
                        disabled={isSubmitting}
                      />
                      <span className="text-sm text-muted">
                        I agree to be contacted regarding my inquiry. <span className="text-red-500">*</span>
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 text-xs text-red-600">{errors.consent}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-8 w-full rounded-md bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-forest-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
