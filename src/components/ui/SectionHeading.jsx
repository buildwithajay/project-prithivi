export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center'

  return (
    <div className={`mb-12 ${alignClass}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold text-forest md:text-4xl">{title}</h2>
      {subtitle && (
        <p className={`mt-4 max-w-3xl text-lg text-muted ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-16 bg-gold ${align === 'center' ? 'mx-auto' : ''}`}
      />
    </div>
  )
}
