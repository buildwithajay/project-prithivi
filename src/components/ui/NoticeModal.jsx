import { useEffect, useState } from 'react'

export default function NoticeModal() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const seen = localStorage.getItem('seenNotice')
      if (!seen) {
        // show modal on first visit
        setVisible(true)
      }
    } catch (e) {
      setVisible(true)
    }
  }, [])

  function close(remember = true) {
    if (remember) {
      try {
        localStorage.setItem('seenNotice', '1')
      } catch (e) {}
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={() => close(false)} />

      <div className="relative z-10 w-11/12 max-w-2xl rounded-lg bg-white p-6 shadow-lg">
        <header className="mb-4 flex items-start justify-between">
          <h3 className="text-lg font-semibold text-forest">Important notice</h3>
          <button
            aria-label="Close notice"
            className="ml-4 rounded-md px-2 py-1 text-sm text-muted hover:bg-gray-100"
            onClick={() => close()}
          >
            ✕
          </button>
        </header>

        <div className="prose max-w-none text-sm text-muted">
          <p>
            Welcome — please review this important announcement before continuing. You can
            download the full notice as a PDF using the link below.
          </p>
          <p>
            <a
              href="/important-notice.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-gold underline"
            >
              Download the notice (PDF)
            </a>
          </p>
        </div>

        <footer className="mt-6 flex justify-end gap-3">
          <button
            className="rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-forest hover:bg-gray-50"
            onClick={() => close(false)}
          >
            Close
          </button>
          <button
            className="rounded-md bg-forest px-4 py-2 text-sm font-medium text-white hover:opacity-95"
            onClick={() => close(true)}
          >
            Acknowledge
          </button>
        </footer>
      </div>
    </div>
  )
}
