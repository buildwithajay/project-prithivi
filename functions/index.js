import { onCall, HttpsError } from 'firebase-functions/v2/https'
import { defineSecret, defineString } from 'firebase-functions/params'
import { initializeApp } from 'firebase-admin/app'
import { getFirestore, Timestamp } from 'firebase-admin/firestore'
import nodemailer from 'nodemailer'

initializeApp()

const authorityEmail = defineString('AUTHORITY_EMAIL')
const fromEmail = defineString('FROM_EMAIL')
const smtpHost = defineString('SMTP_HOST', { default: '' })
const smtpPort = defineString('SMTP_PORT', { default: '587' })
const smtpUser = defineString('SMTP_USER', { default: '' })
const smtpPass = defineSecret('SMTP_PASS')
const sendgridApiKey = defineSecret('SENDGRID_API_KEY')

const RATE_LIMIT_MINUTES = 5
const MAX_SUBMISSIONS_PER_WINDOW = 3

const INQUIRY_TYPES = [
  'General Inquiry',
  'Investment Inquiry',
  'Real Estate / Prithvi Green Residency',
  'Partnership',
  'Banking / Finance',
  'Other',
]

function sanitize(value) {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/[<>]/g, '')
}

function validateInquiry(data) {
  const fullName = sanitize(data.fullName)
  const email = sanitize(data.email)
  const phone = sanitize(data.phone)
  const inquiryType = sanitize(data.inquiryType)
  const message = sanitize(data.message)

  if (!fullName || fullName.length > 100) {
    throw new HttpsError('invalid-argument', 'Invalid full name.')
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpsError('invalid-argument', 'Invalid email address.')
  }

  if (!phone || phone.replace(/\D/g, '').length < 7) {
    throw new HttpsError('invalid-argument', 'Invalid phone number.')
  }

  if (!INQUIRY_TYPES.includes(inquiryType)) {
    throw new HttpsError('invalid-argument', 'Invalid inquiry type.')
  }

  if (!message || message.length > 2000) {
    throw new HttpsError('invalid-argument', 'Invalid message.')
  }

  return { fullName, email, phone, inquiryType, message }
}

async function checkRateLimit(email) {
  const db = getFirestore()
  const windowStart = Timestamp.fromMillis(Date.now() - RATE_LIMIT_MINUTES * 60 * 1000)

  const recent = await db
    .collection('inquiries')
    .where('email', '==', email)
    .where('createdAt', '>=', windowStart)
    .get()

  if (recent.size >= MAX_SUBMISSIONS_PER_WINDOW) {
    throw new HttpsError(
      'resource-exhausted',
      'Too many inquiries submitted. Please try again later.',
    )
  }
}

function createTransporter() {
  const sendgridKey = sendgridApiKey.value()
  if (sendgridKey) {
    return nodemailer.createTransport({
      host: 'smtp.sendgrid.net',
      port: 587,
      secure: false,
      auth: {
        user: 'apikey',
        pass: sendgridKey,
      },
    })
  }

  const host = smtpHost.value()
  const user = smtpUser.value()
  const pass = smtpPass.value()

  if (!host || !user || !pass) {
    throw new HttpsError(
      'failed-precondition',
      'Email service is not configured. Contact the administrator.',
    )
  }

  return nodemailer.createTransport({
    host,
    port: Number(smtpPort.value()) || 587,
    secure: false,
    auth: { user, pass },
  })
}

function buildEmailBody(inquiry, submittedAt) {
  return `
New website inquiry received.

Full Name: ${inquiry.fullName}
Email: ${inquiry.email}
Phone: ${inquiry.phone}
Inquiry Type: ${inquiry.inquiryType}

Message:
${inquiry.message}

Submitted: ${submittedAt}
  `.trim()
}

export const sendInquiryEmail = onCall(
  {
    secrets: [smtpPass, sendgridApiKey],
    maxInstances: 10,
  },
  async (request) => {
    const inquiry = validateInquiry(request.data)
    await checkRateLimit(inquiry.email)

    const submittedAt = request.data.submittedAt
      ? new Date(request.data.submittedAt).toLocaleString('en-NP', { timeZone: 'Asia/Kathmandu' })
      : new Date().toLocaleString('en-NP', { timeZone: 'Asia/Kathmandu' })

    const transporter = createTransporter()
    const recipient = authorityEmail.value()
    const sender = fromEmail.value() || smtpUser.value()

    if (!recipient) {
      throw new HttpsError('failed-precondition', 'Authority email is not configured.')
    }

    await transporter.sendMail({
      from: sender,
      to: recipient,
      replyTo: inquiry.email,
      subject: `New Website Inquiry - ${inquiry.inquiryType}`,
      text: buildEmailBody(inquiry, submittedAt),
    })

    return { success: true }
  },
)
