export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null

  const styles =
    type === 'success'
      ? 'border-green-200 bg-green-50 text-green-800'
      : 'border-red-200 bg-red-50 text-red-800'

  return (
    <div
      role="alert"
      className={`fixed right-4 top-24 z-50 max-w-sm rounded-lg border px-4 py-3 shadow-lg ${styles}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium">{message}</p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-current opacity-60 hover:opacity-100"
            aria-label="Dismiss"
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}
