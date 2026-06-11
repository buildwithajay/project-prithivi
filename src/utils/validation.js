const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const inquiryTypes = [
  'General Inquiry',
  'Investment Inquiry',
  'Real Estate / Prithvi Green Residency',
  'Partnership',
  'Banking / Finance',
  'Other',
]

export function sanitizeInput(value) {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/[<>]/g, '')
}

export function validateContactForm(form) {
  const errors = {}
  const fullName = sanitizeInput(form.fullName)
  const email = sanitizeInput(form.email)
  const phone = sanitizeInput(form.phone)
  const message = sanitizeInput(form.message)

  if (!fullName) {
    errors.fullName = 'Full name is required.'
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.'
  }

  if (!email) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!phone) {
    errors.phone = 'Phone number is required.'
  } else if (phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Phone number must be at least 7 digits.'
  }

  if (!form.inquiryType) {
    errors.inquiryType = 'Please select an inquiry type.'
  }

  if (!message) {
    errors.message = 'Message is required.'
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.'
  }

  if (!form.consent) {
    errors.consent = 'You must agree to be contacted regarding your inquiry.'
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    sanitized: {
      fullName,
      email,
      phone,
      inquiryType: form.inquiryType,
      message,
      consent: form.consent,
    },
  }
}
