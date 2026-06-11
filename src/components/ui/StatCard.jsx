export default function StatCard({ label, value }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <p className="text-xs font-semibold uppercase tracking-wide text-gold">
        {label}
      </p>
      <p className="mt-2 text-base font-medium leading-relaxed text-forest">
        {value}
      </p>
    </div>
  )
}
