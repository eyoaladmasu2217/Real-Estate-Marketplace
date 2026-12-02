import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone, Star } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { useContact } from '../components/ContactModal'
import { companies } from '../data/companies'
import { getPropertiesByCompany } from '../data/properties'
import { formatPrice } from '../lib/format'

function CompanyCard({ company, onContact }) {
  const listings = getPropertiesByCompany(company.id)

  return (
    <article className="card overflow-hidden">
      <div
        className="relative overflow-hidden p-5 text-white"
        style={{
          backgroundColor: company.accent,
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))',
        }}
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-black/20 text-lg font-bold ring-1 ring-white/25">
              {company.initials}
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold leading-tight">{company.name}</h3>
              <p className="mt-0.5 text-xs text-white">{company.tagline}</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 text-xs font-bold">
            <Star className="h-3 w-3 fill-gold-300 text-gold-300" /> {company.rating}
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="max-w-prose text-sm leading-relaxed text-ink-500">{company.description}</p>

        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-sand-50 p-2.5">
            <p className="font-display text-lg font-semibold text-ink-900">{company.projects}</p>
            <p className="text-xs text-ink-500">Projects</p>
          </div>
          <div className="rounded-xl bg-sand-50 p-2.5">
            <p className="font-display text-lg font-semibold text-ink-900">{listings.length}</p>
            <p className="text-xs text-ink-500">On Betach</p>
          </div>
          <div className="rounded-xl bg-sand-50 p-2.5">
            <p className="font-display text-lg font-semibold text-ink-900">{company.founded}</p>
            <p className="text-xs text-ink-500">Founded</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {company.areas.map((area) => (
            <span key={area} className="chip text-xs">
              <MapPin className="h-3 w-3" /> {area}
            </span>
          ))}
        </div>

        {listings.length > 0 ? (
          <div className="mt-4 grid grid-cols-3 gap-1.5">
            {listings.slice(0, 3).map((property) => (
              <Link
                key={property.id}
                to={`/property/${property.id}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-ink-100"
                title={property.title}
              >
                <img
                  src={property.images[0]}
                  alt={property.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/80 to-transparent px-1.5 pb-1 pt-4 text-xs font-semibold text-white">
                  {formatPrice(property)}
                </span>
              </Link>
            ))}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={`/browse?company=${company.id}`} className="btn btn-primary btn-sm">
            View homes
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button type="button" onClick={() => onContact(company)} className="btn btn-ghost btn-sm">
            <Mail className="h-3.5 w-3.5" /> Contact
          </button>
          <a
            href={`tel:${company.phone.replace(/\s/g, '')}`}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:bg-ink-50 hover:text-ink-900"
            aria-label={`Call ${company.name}`}
          >
            <Phone className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Companies() {
  const { openContact } = useContact()

  const openCompany = (company) =>
    openContact({
      name: company.name,
      role: `Developer · ${company.tagline}`,
      phone: company.phone,
      email: company.email,
      context: `Developer enquiry · ${company.areas.join(', ')}`,
      intent: 'Contact developer',
      defaultMessage: `Hello ${company.name}, I’d like to know more about your current homes, availability and payment plans.`,
      responseTime: 'one business day',
      initials: company.initials,
    })

  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pb-14 pt-16 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative">
          <h1 className="display-1 mt-3 max-w-3xl text-balance">
            The builders shaping Addis Ababa — compared side by side.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">
            Track records, active areas, delivery history and the homes each developer has on Betach.
            No brochure language — just what is being built and where.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-ink-200">
            <span className="chip-dark">{companies.length} developers</span>
            <span className="chip-dark">{companies.reduce((sum, item) => sum + item.projects, 0)}+ projects delivered</span>
            <span className="chip-dark">Bole · CMC · Ayat · Summit · Lebu</span>
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-x">
          <h2 className="sr-only">Developers on Betach</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {companies.map((company) => (
              <CompanyCard key={company.id} company={company} onContact={openCompany} />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink-950 p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-semibold">Are you a developer?</p>
              <p className="mt-1 max-w-md text-sm text-ink-300">
                Put your units on Betach with 3D tours, title transparency and direct buyer
                enquiries.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openContact({
                  name: 'Betach partnerships',
                  role: 'Developer onboarding',
                  intent: 'List developer projects',
                  context: 'I’d like to list a development on Betach.',
                  defaultMessage: 'Hello, I represent a developer and would like to list our projects on Betach.',
                  email: 'partners@betach.et',
                  phone: '+251 91 100 0000',
                  responseTime: 'two business days',
                  initials: 'BT',
                })
              }
              className="btn btn-white"
            >
              Start a conversation
            </button>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-100 bg-white py-10">
        <div className="container-x flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <SectionHeading
            eyebrow="Compare units"
            title="Filter homes by developer, area and payment plan."
            className="max-w-xl"
          />
          <Link to="/browse" className="btn btn-primary shrink-0">
            Browse all homes
          </Link>
        </div>
      </section>
    </>
  )
}
