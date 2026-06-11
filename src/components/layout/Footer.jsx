import { Link } from 'react-router-dom'
import { footerContent } from '../../data/companyData'

const quickLinks = [
  { to: '/about', label: 'About' },
  { to: '/sectors', label: 'Investment Sectors' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/project', label: 'Flagship Project' },
  { to: '/governance', label: 'Governance' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-forest-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-gold">{footerContent.companyName}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Registered Office:<br />
              {footerContent.address}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Contact
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                <a href={`mailto:${footerContent.email}`} className="hover:text-gold">
                  {footerContent.email}
                </a>
              </li>
              <li>{footerContent.phone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/60">
          © {year} {footerContent.companyName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
