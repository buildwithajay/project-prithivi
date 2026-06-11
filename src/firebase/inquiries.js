import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { httpsCallable } from 'firebase/functions'
import { db, functions } from './config'

const inquiriesRef = collection(db, 'inquiries')

export async function submitInquiry(inquiryData) {
  const docRef = await addDoc(inquiriesRef, {
    ...inquiryData,
    createdAt: serverTimestamp(),
    status: 'new',
  })

  try {
    const sendInquiryEmail = httpsCallable(functions, 'sendInquiryEmail')
    await sendInquiryEmail({
      inquiryId: docRef.id,
      ...inquiryData,
      submittedAt: new Date().toISOString(),
    })
  } catch (emailError) {
    console.error('Email notification failed:', emailError)
  }

  return docRef.id
}
