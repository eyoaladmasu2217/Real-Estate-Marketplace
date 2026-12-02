import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Box,
  Building2,
  Droplets,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  Wallet,
  Zap,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { useContact } from '../components/ContactModal'
import { companies } from '../data/companies'
import { neighborhoods } from '../data/neighborhoods'
import { properties } from '../data/properties'

const pillars = [
  {
    icon: Box,
    title: '3D before the visit',
    body: 'Walk the exact apartment, check the floor and orientation, hide the furniture and see how the unit sits in the building.',
  },
  {
    icon: Droplets,
    title: 'Utilities disclosed',
    body: 'Water supply days, reserve tanks, generator capacity and load-shedding risk — the systems that decide your week.',
  },
  {
    icon: MapPin,
    title: 'The street, not just the pin',
    body: 'Distance to the main road, traffic, transport, shops, cafés, schools and hospitals with realistic travel times.',
  },
  {
    icon: Wallet,
    title: 'Payment in the open',
    body: 'Cash, transfer, installments and mortgages compared side by side, with deposit, term and rate assumptions shown.',
  },
  {
    icon: Scale,
    title: 'Independent legal cover',
    body: 'Title status, required documents and contract types — with a licensed property lawyer one click away.',
  },
  {
    icon: ShieldCheck,
    title: 'No brochure language',
    body: 'Every listing is structured the same way, so you can compare what actually matters across developers and areas.',
  },
]

const steps = [
  {
    step: '01',
    title: 'Search with context',
    body: 'Filter by area, budget, building systems and legal status — not just price and bedrooms.',
  },
  {
    step: '02',
    title: 'Walk it in 3D',
    body: 'Explore the exact layout, furniture-free space, floor position and balcony orientation.',
  },
  {
    step: '03',
    title: 'Check the numbers',
    body: 'Compare payment routes, move-in costs and the true monthly commitment before you commit.',
  },
  {
    step: '04',
    title: 'Bring your people',
    body: 'Message a verified agent and an independent lawyer in the same place, then book the viewing.',
  },
]

export default function About() {
  const { openContact } = useContact()

  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pb-16 pt-16 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-brand-300">About Betach</p>
            <h1 className="display-1 mt-3 text-balance">
              Real estate in Addis, with the details that actually decide a home.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">
              Betach is a 3D-first marketplace for apartments and villas in Addis Ababa. We built it
              around a simple frustration: listings show a price and a photo, but not the floor, the
              view, the water pressure, the walk to the main road or the contract you will sign.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link to="/browse" className="btn btn-primary">
                Browse homes
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openContact({
                    name: 'Betach team',
                    role: 'Questions & partnerships',
                    intent: 'Say hello',
                    context: 'General enquiry about Betach.',
                    defaultMessage: 'Hello Betach team, I have a question about the platform.',
                    email: 'hello@betach.et',
                    phone: '+251 91 100 0000',
                    responseTime: 'one business day',
                    initials: 'BT',
                  })
                }
                className="btn btn-white"
              >
                Say hello
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              [properties.length, 'homes mapped'],
              [companies.length, 'developers'],
              [neighborhoods.length, 'neighbourhoods'],
              ['3D', 'every listing'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-display text-3xl font-bold text-white">{value}</p>
                <p className="mt-1 text-[11px] text-ink-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we believe"
            title="A home is a system, not a photograph."
            subtitle="These are the six things Betach puts on every listing because they change how a home actually feels to live in."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="card p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold text-ink-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ink-500">{pillar.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="How Betach works"
            title="Four steps from browsing to a viewing."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div key={item.step} className="relative rounded-2xl border border-ink-100 bg-white p-5">
                <span className="font-display text-3xl font-bold text-brand-200">{item.step}</span>
                <h3 className="mt-2 font-display text-sm font-semibold text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-ink-500">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHeading
              eyebrow="Built for Addis"
              title="Local by design."
              subtitle="Betach is modelled on the Addis Ababa market: the developers, the sub-cities, the leasehold system, the utilities and the way people actually pay for homes."
            />
            <div className="mt-6 space-y-3">
              {[
                [Building2, 'Developers', 'Sunshine, Gift, Noah, Flintstone, Ayat, Ovid, Sante and Ekti.'],
                [Store, 'Neighbourhoods', 'Bole, Old Airport, CMC, Ayat, Summit, Sarbet, Gerji and Lebu.'],
                [Zap, 'Building systems', 'Water tanks, generators, inverters, internet options and lifts.'],
                [Scale, 'Legal context', 'Leasehold, condominium bylaws, contracts, taxes and power of attorney.'],
              ].map(([Icon, title, body]) => (
                <div key={title} className="flex items-start gap-3 rounded-xl border border-ink-100 bg-sand-50 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-ink-100">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink-900">{title}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-ink-500">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-ink-950 p-6 text-white">
              <Sparkles className="h-5 w-5 text-brand-300" />
              <p className="mt-2 font-display text-lg font-semibold">Our promise</p>
              <p className="mt-2 text-[11px] leading-relaxed text-ink-300">
                We do not sell listings, take a cut of legal fees or hide the downsides of a
                building. The goal is a buyer who walks into a viewing already knowing the floor,
                the payment plan and the paperwork.
              </p>
            </div>
            <div className="rounded-2xl border border-gold-200 bg-gold-100 p-5 text-gold-700">
              <p className="font-display text-sm font-semibold">A prototype, clearly labelled</p>
              <p className="mt-1.5 text-[11px] leading-relaxed">
                Betach is a product prototype. Listings, companies, agents and lawyers shown here are
                illustrative and modelled on the Addis Ababa market. Prices, availability and legal
                content should be independently verified. Legal information is general guidance, not
                legal advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink-950 py-12 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-brand-300">Ready to look?</p>
            <h2 className="display-3 mt-2 text-white">Start with the homes, stay for the details.</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/browse" className="btn btn-primary">
              Browse homes
            </Link>
            <Link to="/companies" className="btn btn-white">
              Meet the developers
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
