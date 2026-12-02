import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CalendarClock,
  CheckCircle2,
  Droplets,
  FileCheck2,
  Landmark,
  MapPin,
  Route,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Wallet,
  Zap,
} from 'lucide-react'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import SectionHeading from '../components/SectionHeading'
import PaymentCalculator from '../components/PaymentCalculator'
import { useContact } from '../components/ContactModal'
import { companies } from '../data/companies'
import { neighborhoods } from '../data/neighborhoods'
import { agents } from '../data/agents'
import { lawyers } from '../data/lawyers'
import { properties, getFeaturedProperties } from '../data/properties'
import { formatETB } from '../lib/format'

const insightRows = [
  {
    icon: Box,
    title: 'The exact unit, floor and view',
    detail: 'Room-by-room 3D, orientation and building position.',
  },
  {
    icon: Droplets,
    title: 'Water and power, in plain numbers',
    detail: 'Supply days, tank size, generator capacity and load-shedding.',
  },
  {
    icon: Route,
    title: 'The street, not just the address',
    detail: 'Main-road distance, traffic, transport, shops and hospitals.',
  },
  {
    icon: ShieldCheck,
    title: 'Legal and payment clarity',
    detail: 'Title checks, contract types, lawyers and financing options.',
  },
]

const difference = [
  {
    icon: Box,
    title: '3D before the site visit',
    body: 'Walk the exact layout, check which floor you are on and see what the balcony actually looks at.',
    stat: 'Floor 12 of 24 mapped',
    tone: 'bg-brand-50 text-brand-800 border-brand-100',
  },
  {
    icon: Zap,
    title: 'Building systems, scored',
    body: 'Water reliability, reserve tanks, generator capacity and internet options — disclosed on every listing.',
    stat: '5 days/wk water · 30 kVA backup',
    tone: 'bg-gold-100 text-gold-700 border-gold-200',
  },
  {
    icon: Store,
    title: 'Daily-life intelligence',
    body: 'Distance to the main road, cafés, shops, hospitals, schools and realistic commute times.',
    stat: 'Walk score 88 · 250 m to main road',
    tone: 'bg-ink-50 text-ink-800 border-ink-100',
  },
  {
    icon: FileCheck2,
    title: 'Verified legal environment',
    body: 'Title status, required documents and contract types — with a licensed lawyer one click away.',
    stat: 'Title verified · 4 document checks',
    tone: 'bg-brand-50 text-brand-800 border-brand-100',
  },
]

const paymentModes = [
  {
    icon: Wallet,
    title: 'Cash or bank transfer',
    body: 'Completed units with verified titles, paid in full at transfer.',
  },
  {
    icon: CalendarClock,
    title: 'Developer installments',
    body: '10–30% down, then 12–60 monthly payments at agreed rates.',
  },
  {
    icon: Landmark,
    title: 'Bank mortgage',
    body: 'Partnered with CBE, Awash, Dashen, Abyssinia and Zemen.',
  },
]

export default function Home() {
  const featured = getFeaturedProperties()
  const { openContact } = useContact()
  const leadAgent = agents[0]
  const leadLawyer = lawyers[0]

  const stats = [
    { value: `${properties.length}`, label: 'verified homes' },
    { value: `${companies.length}`, label: 'major developers' },
    { value: `${neighborhoods.length}`, label: 'Addis neighbourhoods' },
    { value: `${agents.length + lawyers.length}`, label: 'agents & lawyers' },
  ]

  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2200&q=80"
            alt="Addis Ababa apartment towers at dusk"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/40" />
          <div className="absolute inset-0 bg-hero-grain opacity-40" />
        </div>

        <div className="container-x relative pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-200 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Addis Ababa · 3D-first marketplace
              </span>
              <h1 className="display-1 mt-5 max-w-3xl text-balance">
                See the exact home.
                <br className="hidden sm:block" /> Know the street.{' '}
                <span className="text-brand-300">Buy with confidence.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-200">
                Walk through apartments in 3D, check water and power reliability, compare payment
                plans and talk to verified lawyers and agents — all before you step on site.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-ink-300">
                <span className="text-ink-400">Popular:</span>
                {['Bole', 'Old Airport', 'CMC', 'Ayat', 'Summit'].map((area) => (
                  <Link
                    key={area}
                    to={`/browse?location=${encodeURIComponent(area)}`}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-white/85 transition hover:border-brand-400/40 hover:bg-white/10 hover:text-white"
                  >
                    {area}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/20 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-200">
                    Every listing answers
                  </p>
                  <Sparkles className="h-4 w-4 text-gold-300" />
                </div>
                <ul className="mt-4 space-y-3.5">
                  {insightRows.map((row) => {
                    const Icon = row.icon
                    return (
                      <li key={row.title} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-300 ring-1 ring-white/10">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-white">{row.title}</p>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-ink-300">
                            {row.detail}
                          </p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-ink-950/50 p-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">Built around Addis</p>
                    <p className="mt-0.5 truncate text-[10px] text-ink-300">
                      Bole · CMC · Ayat · Summit · Sarbet · Lebu
                    </p>
                  </div>
                  <span className="ml-auto shrink-0 rounded-full bg-white/10 px-2 py-1 text-[10px] font-semibold text-brand-200">
                    8 areas
                  </span>
                </div>
              </div>
            </div>
          </div>

          <SearchBar className="mt-8 max-w-4xl" />

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-5">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span className="font-display text-xl font-semibold text-white">{stat.value}</span>
                <span className="text-[11px] uppercase tracking-wider text-ink-300">
                  {stat.label}
                </span>
              </div>
            ))}
            <span className="ml-auto hidden items-center gap-2 text-[11px] text-ink-300 sm:flex">
              <CheckCircle2 className="h-3.5 w-3.5 text-brand-400" />
              No buyer introductions fees
            </span>
          </div>
        </div>
      </section>

      <section className="border-b border-ink-100 bg-white">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
            Major developers on Betach
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {companies.map((company) => (
              <Link
                key={company.id}
                to={`/browse?company=${company.id}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-500 transition hover:text-ink-900"
              >
                <span
                  className="grid h-6 w-6 place-items-center rounded-md text-[10px] font-bold text-white"
                  style={{ backgroundColor: company.accent }}
                >
                  {company.initials}
                </span>
                <span className="hidden md:inline">{company.name}</span>
              </Link>
            ))}
          </div>
          <Link to="/companies" className="link-arrow shrink-0">
            All developers
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Hand-picked this week"
            title="Homes worth walking through — in 3D."
            subtitle="Every featured listing is checked for title status, building systems and honest neighbourhood data before it goes live."
            action="Browse all homes"
            actionTo="/browse"
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-4">
            <p className="text-xs text-ink-500">
              Looking for something more specific? Filter by water reliability, generator, floor,
              payment plan and neighbourhood.
            </p>
            <Link to="/browse" className="link-arrow">
              Open the full marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">The Betach difference</p>
            <h2 className="display-2 mt-2 text-balance">
              A listing photo tells you almost nothing. We fix that.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-500">
              Ethiopian buyers told us the same things again and again: the legal process is
              confusing, the exact apartment is never what the render showed, and nobody tells you
              how often the water or power goes out.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-500">
              Betach turns those unknowns into structured, comparable information — so you can ask
              better questions, negotiate with confidence and involve a lawyer at the right moment.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ['3D floor plan', 'Room dimensions & furniture'],
                ['Utility truth', 'Water, power, generator'],
                ['Street reality', 'Traffic, transport, shops'],
                ['Legal & payment', 'Title, contracts, financing'],
              ].map(([title, detail]) => (
                <div
                  key={title}
                  className="rounded-xl border border-ink-100 bg-sand-50 p-3.5"
                >
                  <p className="text-xs font-semibold text-ink-900">{title}</p>
                  <p className="mt-0.5 text-[11px] text-ink-500">{detail}</p>
                </div>
              ))}
            </div>

            <Link to="/property/sunshine-bole-tower" className="btn btn-primary mt-6">
              Try a 3D walkthrough
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {difference.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${item.tone}`}
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 shadow-sm ring-1 ring-black/5">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{item.body}</p>
                  <p className="mt-3 inline-flex rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-semibold text-ink-700 ring-1 ring-black/5">
                    {item.stat}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="neighbourhoods" className="section bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Know the street"
            title="Explore Addis, one neighbourhood at a time."
            subtitle="Average prices, walkability, transport and the everyday places that decide whether a home actually works for you."
            action="See all listings"
            actionTo="/browse"
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {neighborhoods.map((area) => (
              <Link
                key={area.id}
                to={`/browse?location=${encodeURIComponent(area.name)}`}
                className="group relative overflow-hidden rounded-2xl bg-ink-950"
              >
                <div className="aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src={area.image}
                    alt={`${area.name}, Addis Ababa`}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.06] group-hover:opacity-100"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <span className="rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-ink-800 backdrop-blur">
                    Walk {area.walkScore}
                  </span>
                  <span className="rounded-full bg-ink-950/60 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur">
                    {area.traffic} traffic
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-semibold">{area.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/75">
                        {area.tagline}
                      </p>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-brand-500">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[10px] text-white/70">
                    <span>Avg. {formatETB(area.avgPricePerSqm)}/m²</span>
                    <span>{area.bestFor[0]}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-hero-grain opacity-30" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gold-500/5 blur-3xl" />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-brand-300">Payment, made clear</p>
            <h2 className="display-2 mt-2 max-w-xl text-balance">
              Know the real number before you commit.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-300">
              Asking price is only part of the story. Compare cash, developer installments and bank
              mortgages side by side — including the deposit, monthly payment and total interest.
            </p>

            <div className="mt-7 space-y-3">
              {paymentModes.map((mode) => {
                const Icon = mode.icon
                return (
                  <div
                    key={mode.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{mode.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-300">{mode.body}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <Link to="/legal" className="link-arrow mt-6 text-brand-300">
              Read the Ethiopian buying guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <PaymentCalculator
            price={25000000}
            initialDownPct={30}
            initialMonths={36}
            initialRate={9}
            title="Example · ETB 25M home"
          />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="People, not portals"
            title="You don’t have to figure out the paperwork alone."
            subtitle="Agents who know the building. Lawyers who check the title. Both verified, both one click away."
            action="Browse all professionals"
            actionTo="/agents"
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="card overflow-hidden">
              <div className="grid sm:grid-cols-[150px_1fr]">
                <img
                  src={leadAgent.photo}
                  alt={leadAgent.name}
                  className="h-40 w-full object-cover sm:h-full"
                  loading="lazy"
                />
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="chip-brand">Verified agent</span>
                    <span className="text-[11px] font-semibold text-gold-600">
                      ★ {leadAgent.rating}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink-950">
                    {leadAgent.name}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {leadAgent.title} · {companies.find((c) => c.id === leadAgent.companyId)?.name}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-500">
                    {leadAgent.bio}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {leadAgent.specialties.slice(0, 2).map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                    <span className="chip">Replies {leadAgent.responseTime}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openContact({
                        name: leadAgent.name,
                        role: leadAgent.title,
                        phone: leadAgent.phone,
                        email: leadAgent.email,
                        photo: leadAgent.photo,
                        context: 'General buying enquiry via Betach',
                        defaultMessage:
                          'Hello, I would like help finding an apartment in Addis Ababa.',
                        responseTime: leadAgent.responseTime,
                      })
                    }
                    className="btn btn-primary btn-sm mt-4"
                  >
                    Talk to {leadAgent.name.split(' ')[0]}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="grid sm:grid-cols-[150px_1fr]">
                <img
                  src={leadLawyer.photo}
                  alt={leadLawyer.name}
                  className="h-40 w-full object-cover sm:h-full"
                  loading="lazy"
                />
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="chip-gold">Verified lawyer</span>
                    <span className="text-[11px] font-semibold text-gold-600">
                      ★ {leadLawyer.rating}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink-950">
                    {leadLawyer.name}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {leadLawyer.title} · {leadLawyer.firm}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-500">
                    {leadLawyer.bio}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {leadLawyer.specialties.slice(0, 2).map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                    <span className="chip">From {leadLawyer.consultationFee}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openContact({
                        name: leadLawyer.name,
                        role: leadLawyer.title,
                        phone: leadLawyer.phone,
                        email: leadLawyer.email,
                        photo: leadLawyer.photo,
                        context: 'Legal guidance enquiry via Betach',
                        defaultMessage:
                          'Hello, I would like legal guidance on buying an apartment in Addis Ababa.',
                        responseTime: 'under one day',
                      })
                    }
                    className="btn btn-dark btn-sm mt-4"
                  >
                    Book a consultation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Store, title: 'Shops & cafés', detail: 'Know what is walkable before you buy.' },
              { icon: Droplets, title: 'Water schedule', detail: 'Supply days and tank capacity disclosed.' },
              { icon: Route, title: 'Real commute', detail: 'Main-road distance and traffic notes.' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-3 rounded-xl border border-ink-100 bg-sand-50 p-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-ink-100">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink-900">{item.title}</p>
                    <p className="mt-0.5 text-[11px] text-ink-500">{item.detail}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-hero-grain opacity-30" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="container-x relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-200">
              Ready when you are
            </p>
            <h2 className="display-2 mt-2 text-balance">
              Find a home that fits your life — not just your budget.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-brand-100">
              Start with a 3D tour, compare the building systems and neighbourhood, then bring in an
              agent and a lawyer when you are ready. No pressure, no hidden fees.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/browse" className="btn btn-white btn-lg">
              Browse Addis homes
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() =>
                openContact({
                  name: 'Betach buyer support',
                  role: 'Talk to a local expert',
                  intent: 'Talk to an expert',
                  context: 'Help me choose a home in Addis Ababa',
                  defaultMessage:
                    'Hello, I would like help comparing homes, payment plans and neighbourhoods in Addis Ababa.',
                  phone: '+251 91 100 0000',
                  email: 'hello@betach.et',
                  responseTime: 'under one business day',
                  initials: 'BT',
                })
              }
              className="btn btn-lg border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/15"
            >
              <Users className="h-4 w-4" />
              Talk to an expert
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
