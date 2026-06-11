import Hero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import StatCard from '../components/ui/StatCard'
import Button from '../components/ui/Button'
import { flagshipProject, projectFacts } from '../data/projectData'

export default function Project() {
  return (
    <>
      <Hero
        title={flagshipProject.name}
        subtitle={`${flagshipProject.type} · ${flagshipProject.location}`}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Flagship Project"
            title="Project Summary"
            subtitle={flagshipProject.summary}
          />
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Details"
            title="Project Facts"
            subtitle="Key information about the Prithvi Green Residency development."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projectFacts.map((fact) => (
              <StatCard key={fact.label} label={fact.label} value={fact.value} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-forest">Interested in this project?</h2>
          <p className="mt-4 text-muted">
            Contact us for general information about Prithvi Green Residency.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="primary">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
