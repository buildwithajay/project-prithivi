import Hero from '../components/ui/Hero'
import heroImage from '../assets/hero.jpg'
import SectionHeading from '../components/ui/SectionHeading'
import StatCard from '../components/ui/StatCard'
import Button from '../components/ui/Button'
import { heroContent, companyIntro, companyStats } from '../data/companyData'

export default function Home() {
  return (
    <>
      <Hero
        title={heroContent.title}
        subtitle={heroContent.subtitle}
        primaryCta={{ to: '/sectors', label: 'Explore Our Sectors' }}
        secondaryCta={{ to: '/contact', label: 'Contact Us' }}
        image={heroImage}
        imageAlt="Building project"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Are"
            title="A Trusted Investment Partner in Nepal"
            subtitle={companyIntro}
          />
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Company Profile"
            title="Key Information"
            subtitle="Essential details about our corporate structure and registration."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companyStats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to learn more about our investment approach?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Explore our sectors, governance framework, and flagship real estate project.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/about" variant="gold">
              About Us
            </Button>
            <Button to="/project" variant="secondary">
              View Flagship Project
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
