import Hero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { aboutContent } from '../data/companyData'

export default function About() {
  return (
    <>
      <Hero
        title="About Us"
        subtitle="Building a professionally managed investment house rooted in discipline, transparency, and sustainable growth."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Company Overview"
            title="Who We Are"
            subtitle={aboutContent.overview}
            align="left"
          />
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-bold text-forest">Vision</h3>
              <div className="mt-3 h-1 w-12 bg-gold" />
              <p className="mt-4 leading-relaxed text-muted">{aboutContent.vision}</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-bold text-forest">Mission</h3>
              <div className="mt-3 h-1 w-12 bg-gold" />
              <p className="mt-4 leading-relaxed text-muted">{aboutContent.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Direction"
            title="Strategic Objectives"
            subtitle="The principles that guide every investment decision we make."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.strategicObjectives.map((objective, index) => (
              <div
                key={objective.title}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <span className="text-sm font-bold text-gold">0{index + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-forest">{objective.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{objective.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
