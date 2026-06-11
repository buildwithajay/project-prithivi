import Hero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { governanceContent } from '../data/companyData'

export default function Governance() {
  return (
    <>
      <Hero
        title="Governance"
        subtitle="Disciplined investment practices built on legal compliance, transparency, and professional oversight."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="Governance Approach"
            subtitle={governanceContent.approach}
          />
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Risk Control"
            title="Risk Management"
            subtitle="Structured measures to protect shareholder capital and ensure responsible investment."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {governanceContent.riskManagement.map((item, index) => (
              <div
                key={item.title}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <span className="text-sm font-bold text-gold">0{index + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-forest">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Compliance"
            title="Legal & Financial Discipline"
            subtitle={governanceContent.legalDiscipline}
          />
        </div>
      </section>
    </>
  )
}
