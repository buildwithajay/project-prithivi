import Hero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import SectorIcon from '../components/ui/SectorIcon'
import Button from '../components/ui/Button'
import { sectors } from '../data/sectorData'

export default function Sectors() {
  return (
    <>
      <Hero
        title="Investment Sectors"
        subtitle="Disciplined diversification across five carefully selected sectors of Nepal's economy."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio Focus"
            title="Where We Invest"
            subtitle="Each sector is selected based on research, due diligence, and alignment with our long-term investment strategy."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector) => (
              <article
                key={sector.id}
                className="flex flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <SectorIcon name={sector.icon} />
                <h3 className="text-lg font-semibold text-forest">{sector.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {sector.description}
                </p>
                {sector.id === 'real-estate' && (
                  <div className="mt-4">
                    <Button to="/project" variant="secondary" className="px-4 py-2 text-xs">
                      View Flagship Project
                    </Button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
