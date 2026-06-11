import Hero from '../components/ui/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import { boardMembers, keyPromoters } from '../data/boardData'

function PersonCard({ name, position, bio, profile }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-forest text-xl font-bold text-gold">
        {profile ? (
          <img
            src={profile}
            alt={`${name} profile`}
            className="h-full w-full object-cover"
          />
        ) : (
          name.charAt(0)
        )}
      </div>

      <h3 className="text-lg font-semibold text-forest">{name}</h3>

      {position && (
        <p className="mt-1 text-sm font-medium text-gold">{position}</p>
      )}

      <p className="mt-3 text-sm leading-relaxed text-muted">{bio}</p>
    </div>
  )
}
export default function Leadership() {
  return (
    <>
      <Hero
        title="Leadership"
        subtitle="Experienced professionals guiding the company's investment strategy and governance."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Governance"
            title="Board of Directors"
            subtitle="Our board brings together expertise in finance, real estate, and business development."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {boardMembers.map((member) => (
              <PersonCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Shareholders"
            title="Key Promoters / Shareholders"
            subtitle="Founding investors and institutional partners who support the company's capital base."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {keyPromoters.map((promoter) => (
              <PersonCard key={promoter.name} name={promoter.name} bio={promoter.bio} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
