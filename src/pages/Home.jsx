import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CalendarClock,
  Check,
  Landmark,
  Layers,
  MapPin,
  Moon,
  Route,
  Sofa,
  Wallet,
} from 'lucide-react'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import PaymentCalculator from '../components/PaymentCalculator'
import { useContact } from '../components/ContactModal'
import { companies } from '../data/companies'
import { neighborhoods } from '../data/neighborhoods'
import { agents } from '../data/agents'
import { lawyers } from '../data/lawyers'
import { properties, getFeaturedProperties } from '../data/properties'
import { formatETB, formatPrice } from '../lib/format'

const tourFeatures = [
  {
    icon: Box,
    title: 'Every room, to scale',
    detail: 'Open the living room, bedrooms, kitchen and balcony and read the real dimensions.',
  },
  {
    icon: Layers,
    title: 'The exact floor, in the building',
    detail: 'Switch to building view to see how your unit sits in the tower.',
  },
  {
    icon: Sofa,
    title: 'Furnished or empty',
    detail: 'Turn the furniture off to judge the space, not the styling.',
  },
  {
    icon: Moon,
    title: 'Day and night',
    detail: 'Check the light and orientation before you arrange a viewing.',
  },
]

const paymentModes = [
  {
    icon: Wallet,
    title: 'Cash or bank transfer',
    body: 'Completed units with verified titles, settled at transfer.',
  },
  {
    icon: CalendarClock,
    title: 'Developer installments',
    body: '10–30% down, then 12–60 monthly payments at agreed rates.',
  },
  {
    icon: Landmark,
    title: 'Bank mortgage',
    body: 'Pre-approval supported with CBE, Awash, Dashen, Abyssinia and Zemen.',
  },
]

export default function Home() {
  const featured = getFeaturedProperties()
  const heroHome = featured[0]
  const tourHome = featured[1] || featured[0]
  const { openContact } = useContact()
  const leadAgent = agents[0]
  const leadLawyer = lawyers[0]
  const popularAreas = ['Bole', 'Old Airport', 'CMC', 'Ayat', 'Summit']

  return (
    <>
      <section className="bg-white">
        <div className="container-x pb-12 pt-10 lg:pb-16 lg:pt-14">
          <div className="max-w-3xl">
            <h1 className="display-1 text-balance">
              Find a home you can actually see yourself in.
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-600">
              Walk the exact apartment in 3D, check the street, utilities and payment plan, then
              talk to an agent or a lawyer — before you ever visit.
            </p>

            <SearchBar className="mt-7" />

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                {properties.length} verified listings
              </span>
              <span aria-hidden className="text-ink-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                {companies.length} major developers
              </span>
              <span aria-hidden className="text-ink-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                {agents.length + lawyers.length} agents &amp; lawyers
              </span>
              <span aria-hidden className="text-ink-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                No buyer fees
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-ink-500">Popular:</span>
              {popularAreas.map((area) => (
                <Link
                  key={area}
                  to={`/browse?location=${encodeURIComponent(area)}`}
                  className="rounded-full border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
                >
                  {area}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-9 grid gap-4 lg:grid-cols-[1.45fr_0.55fr]">
            <Link
              to={`/property/${heroHome.id}`}
              className="group relative overflow-hidden rounded-2xl border border-ink-200 bg-ink-100"
            >
              <img
                src={heroHome.images[0]}
                alt={heroHome.title}
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02] sm:aspect-[16/9]"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink-900 shadow-sm ring-1 ring-black/5">
                  For sale
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-950/85 px-3 py-1.5 text-xs font-semibold text-white">
                  <Box className="h-3 w-3" />
                  3D tour
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-xl bg-white p-4 shadow-[0_20px_50px_-30px_rgba(11,15,23,0.6)]">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-ink-500">
                    {heroHome.location.area} · Floor {heroHome.floor} of {heroHome.totalFloors}
                  </p>
                  <p className="mt-0.5 truncate font-display text-lg font-semibold text-ink-950">
                    {heroHome.title}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-brand-700">
                    {formatPrice(heroHome)}
                  </p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>

            <div className="grid gap-4">
              <Link
                to={`/property/${heroHome.id}#tour`}
                className="flex flex-col justify-between rounded-2xl bg-brand-600 p-5 text-white transition hover:bg-brand-700"
              >
                <Box className="h-6 w-6" />
                <div>
                  <p className="mt-6 font-display text-xl font-semibold">Step inside in 3D</p>
                  <p className="mt-1 text-sm leading-relaxed text-white">
                    Furniture on or off, any room, the exact floor.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Open a walkthrough
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              <Link
                to={`/property/${tourHome.id}`}
                className="group relative overflow-hidden rounded-2xl border border-ink-200 bg-ink-100"
              >
                <img
                  src={tourHome.images[0]}
                  alt={tourHome.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-lg bg-white p-3 shadow-sm">
                  <p className="text-xs text-ink-500">{tourHome.location.area}</p>
                  <p className="mt-0.5 text-sm font-semibold text-ink-950">
                    {formatPrice(tourHome)}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink-100 bg-white">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center">
          <p className="text-xs font-medium text-ink-500">
            Listings from Addis Ababa’s major developers
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {companies.map((company) => (
              <Link
                key={company.id}
                to={`/browse?company=${company.id}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 transition hover:text-ink-950"
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-ink-900 text-xs font-bold text-white">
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

      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="display-2">Homes worth a closer look.</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600">
                Each one opens in 3D, with the title status, building systems and payment plan
                shown before you enquire.
              </p>
            </div>
            <Link to="/browse" className="link-arrow shrink-0">
              Browse all homes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-x grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <h2 className="display-2 text-balance">Walk the unit before you book a visit.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-600">
              Photos show a showhome. Betach opens the exact unit: the real floor, the real layout
              and the space you get when the furniture is gone.
            </p>

            <ul className="mt-7 space-y-5">
              {tourFeatures.map((feature) => {
                const Icon = feature.icon
                return (
                  <li key={feature.title} className="flex gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-ink-200">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{feature.title}</p>
                      <p className="mt-0.5 max-w-md text-xs leading-relaxed text-ink-600">
                        {feature.detail}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>

            <Link
              to={`/property/${heroHome.id}#tour`}
              className="btn btn-primary mt-7"
            >
              Open a 3D walkthrough
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-ink-200 bg-white p-2 shadow-[0_24px_60px_-40px_rgba(11,15,23,0.5)]">
            <div className="relative overflow-hidden rounded-xl bg-ink-950">
              <img
                src={tourHome.images[0]}
                alt={`${tourHome.title} interior`}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-ink-950/85 px-3 py-1.5 text-xs font-semibold text-white">
                Floor {tourHome.floor} of {tourHome.totalFloors}
              </span>
              <Link
                to={`/property/${tourHome.id}#tour`}
                className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-white p-3 shadow-sm"
              >
                <div>
                  <p className="text-xs text-ink-500">Now viewing</p>
                  <p className="text-sm font-semibold text-ink-950">Living room</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
                    Furnished
                  </span>
                  <span className="rounded-full border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-600">
                    Empty
                  </span>
                </div>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 px-2 pb-1 pt-3 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                Select any room
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                Toggle furniture
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                See the building
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-brand-600" />
                Day and night
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="neighbourhoods" className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="display-2">Know the street, not just the home.</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600">
                Main-road distance, traffic, transport terminals and the everyday places that
                decide whether a home actually works for you.
              </p>
            </div>
            <Link to="/browse" className="link-arrow shrink-0">
              See all listings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {neighborhoods.slice(0, 4).map((area) => (
              <Link
                key={area.id}
                to={`/browse?location=${encodeURIComponent(area.name)}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-xl border border-ink-200 bg-ink-100">
                  <img
                    src={area.image}
                    alt={`${area.name}, Addis Ababa`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold text-ink-950">{area.name}</h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-ink-500">{area.tagline}</p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-500 transition group-hover:text-brand-600" />
                </div>
                <p className="mt-2 text-xs text-ink-500">
                  Walk {area.walkScore} · {area.traffic} traffic · Avg {formatETB(area.avgPricePerSqm)}/m²
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-7">
            <Link to="/browse" className="link-arrow">
              Explore all {neighborhoods.length} Addis neighbourhoods
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-x grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <h2 className="display-2 text-balance">Know the real number before you commit.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-600">
              Asking price is only part of the story. Compare cash, developer installments and bank
              mortgages side by side — including the deposit, monthly payment and total interest.
            </p>

            <div className="mt-7 space-y-4">
              {paymentModes.map((mode) => {
                const Icon = mode.icon
                return (
                  <div key={mode.title} className="flex gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-ink-200">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{mode.title}</p>
                      <p className="mt-0.5 max-w-md text-xs leading-relaxed text-ink-600">
                        {mode.body}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <Link to="/legal" className="link-arrow mt-7">
              Read the Ethiopian buying guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <PaymentCalculator
            price={25000000}
            initialDownPct={30}
            initialMonths={36}
            initialRate={9}
            title="Payment planner · ETB 25M home"
          />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="display-2">You don’t have to figure out the paperwork alone.</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600">
                Agents who know the building. Lawyers who check the title. Both verified, both one
                click away.
              </p>
            </div>
            <Link to="/agents" className="link-arrow shrink-0">
              Browse all professionals
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            <div className="card overflow-hidden">
              <div className="grid sm:grid-cols-[150px_1fr]">
                <img
                  src={leadAgent.photo}
                  alt={leadAgent.name}
                  loading="lazy"
                  className="h-40 w-full object-cover sm:h-full"
                />
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="chip-brand">Verified agent</span>
                    <span className="text-xs font-semibold text-gold-700">
                      {leadAgent.rating} rating
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink-950">
                    {leadAgent.name}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {leadAgent.title} ·{' '}
                    {companies.find((company) => company.id === leadAgent.companyId)?.name}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-600">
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
                  loading="lazy"
                  className="h-40 w-full object-cover sm:h-full"
                />
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="chip-gold">Verified lawyer</span>
                    <span className="text-xs font-semibold text-gold-700">
                      {leadLawyer.rating} rating
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink-950">
                    {leadLawyer.name}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {leadLawyer.title} · {leadLawyer.firm}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-600">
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

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-600" />
              Buildings we know by name
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Route className="h-3.5 w-3.5 text-brand-600" />
              Main-road and transport detail
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-brand-600" />
              Title checks before transfer
            </span>
          </div>
        </div>
      </section>

      <section className="bg-brand-600 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-12 sm:py-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="display-2 text-balance text-white">
              Start with the home. We’ll help with the rest.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white">
              Begin with a 3D tour, compare the building and the street, then bring in an agent and
              a lawyer when you are ready. No pressure, no buyer fees.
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
              className="btn btn-lg border border-white/40 bg-transparent text-white hover:bg-white/10"
            >
              Talk to an expert
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
