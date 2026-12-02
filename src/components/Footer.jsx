import { Link } from 'react-router-dom'
import { Instagram, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import Logo from './Logo'
import { neighborhoods } from '../data/neighborhoods'
import { useContact } from './ContactModal'

const explore = [
  { label: 'Homes for sale', to: '/browse?status=For%20Sale' },
  { label: 'Homes for rent', to: '/browse?status=For%20Rent' },
  { label: 'Saved homes', to: '/saved' },
  { label: 'Neighbourhoods', to: '/#neighbourhoods' },
  { label: 'Major developers', to: '/companies' },
]

const professionals = [
  { label: 'Real estate agents', to: '/agents' },
  { label: 'Property lawyers', to: '/lawyers' },
  { label: 'List your property', to: '/agents' },
  { label: 'For developers', to: '/companies' },
]

export default function Footer() {
  const { openContact } = useContact()

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-200">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="container-x relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              Addis Ababa’s 3D-first real estate marketplace. See the exact apartment, understand the
              building systems, check the neighbourhood — then buy with a lawyer beside you.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href="tel:+251911000000"
                className="flex items-center gap-2 text-ink-200 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-brand-400" /> +251 91 100 0000
              </a>
              <a
                href="mailto:hello@betach.et"
                className="flex items-center gap-2 text-ink-200 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-400" /> hello@betach.et
              </a>
              <p className="flex items-center gap-2 text-ink-300">
                <MapPin className="h-4 w-4 text-brand-400" /> Bole, Addis Ababa, Ethiopia
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2">
              {[Instagram, Linkedin, Send].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ink-300 transition hover:border-brand-400/40 hover:bg-white/5 hover:text-white"
                  aria-label="Betach social media"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {explore.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-ink-200 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400">
              Professionals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {professionals.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-ink-200 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openContact({
                      name: 'Betach partnerships',
                      role: 'Join the Betach network',
                      intent: 'Join the Betach network',
                      context: 'Agent, lawyer or developer partnership.',
                      defaultMessage: 'Hello, I would like to join the Betach professional network.',
                      email: 'partners@betach.et',
                      phone: '+251 91 100 0000',
                      responseTime: 'two business days',
                      initials: 'BT',
                    })
                  }
                  className="text-left text-ink-200 transition hover:text-white"
                >
                  Join the network
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400">
              Legal & trust
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/legal" className="text-ink-200 transition hover:text-white">
                  Ethiopian buying guide
                </Link>
              </li>
              <li>
                <Link to="/legal" className="text-ink-200 transition hover:text-white">
                  Contracts & documents
                </Link>
              </li>
              <li>
                <Link to="/lawyers" className="text-ink-200 transition hover:text-white">
                  Verified lawyers
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ink-200 transition hover:text-white">
                  About Betach
                </Link>
              </li>
            </ul>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-300">
                Neighbourhoods
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-300">
                Bole · Old Airport · CMC · Ayat · Summit · Sarbet · Gerji · Lebu
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-relaxed text-ink-400">
          <p className="max-w-prose">
            <span className="font-semibold text-ink-200">Demo notice:</span> Betach is a product
            prototype. Listings, companies, agents and lawyers shown here are illustrative and
            modelled on the Addis Ababa market. Prices, availability and legal content should be
            independently verified. Legal information is general guidance, not legal advice — always
            work with a licensed Ethiopian lawyer before paying or signing.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 text-xs text-ink-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Betach. Built for Addis Ababa.</p>
          <div className="flex items-center gap-4">
            <Link to="/legal" className="transition hover:text-ink-200">
              Terms
            </Link>
            <Link to="/legal" className="transition hover:text-ink-200">
              Privacy
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              {neighborhoods.length} neighbourhoods covered
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
