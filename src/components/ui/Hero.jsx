import Button from './Button'

export default function Hero({ title, subtitle, primaryCta, secondaryCta, image, imageAlt }) {
  return (
    <section className="relative overflow-hidden bg-forest-dark text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-forest-light)_0%,_transparent_50%)] opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="items-center lg:grid lg:grid-cols-2 lg:gap-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Nepal · Investment · Growth
            </p>
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl">
              {subtitle}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="mt-10 flex flex-wrap gap-4">
                {primaryCta && (
                  <Button to={primaryCta.to} variant="gold">
                    {primaryCta.label}
                  </Button>
                )}
                {secondaryCta && (
                  <Button to={secondaryCta.to} variant="secondary">
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
          </div>

          {image && (
            <div className="mt-8 flex justify-center lg:mt-0 lg:justify-end">
              <img
                src={image}
                alt={imageAlt || 'Hero image'}
                className="w-full max-w-sm rounded-xl object-cover shadow-lg"
              />
            </div>
          )}
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  )
}
