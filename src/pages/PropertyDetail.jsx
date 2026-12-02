import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Bath,
  BedDouble,
  Box,
  Building2,
  Bus,
  CalendarClock,
  Car,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Droplets,
  FileCheck2,
  GraduationCap,
  Heart,
  HeartPulse,
  Landmark,
  Mail,
  MapPin,
  Maximize,
  Phone,
  Route,
  Ruler,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Wallet,
  Wifi,
  Zap,
} from 'lucide-react'
import Apartment3D from '../components/Apartment3D'
import PaymentCalculator from '../components/PaymentCalculator'
import PropertyMap from '../components/PropertyMap'
import PropertyCard from '../components/PropertyCard'
import SectionHeading from '../components/SectionHeading'
import { useContact } from '../components/ContactModal'
import { useFavorites } from '../lib/FavoritesProvider'
import { getCompany } from '../data/companies'
import { getAgent } from '../data/agents'
import { getLawyer } from '../data/lawyers'
import { getProperty, properties } from '../data/properties'
import { getAreaSurroundings, getPeakDelay } from '../data/surroundings'
import {
  cn,
  formatETB,
  formatNumber,
  formatPrice,
  monthlyPayment,
  paymentHeadline,
  scoreLabel,
  scoreTone,
} from '../lib/format'
import NotFound from './NotFound'

const categoryIcons = {
  Shopping: ShoppingBag,
  Cafe: Coffee,
  Hospital: HeartPulse,
  School: GraduationCap,
  Transport: Bus,
  Bank: Landmark,
}

const anchorLinks = [
  ['Overview', 'overview'],
  ['3D tour', 'tour'],
  ['Surroundings', 'surroundings'],
  ['Payment', 'payment'],
  ['Utilities', 'utilities'],
  ['Neighbourhood', 'neighborhood'],
  ['Legal', 'legal'],
  ['Contact', 'contact'],
]

function MetricBar({ label, value, hint, suffix = '%' }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-ink-700">{label}</span>
        <span className="font-semibold text-ink-900">
          {value}
          {suffix}
        </span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div
          className={cn('h-full rounded-full', scoreTone(value))}
          style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
        />
      </div>
      {hint ? <p className="mt-1 text-xs text-ink-500">{hint}</p> : null}
    </div>
  )
}

function FactRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-ink-100 py-2.5 last:border-0">
      <dt className="text-xs text-ink-500">{label}</dt>
      <dd className="text-right text-xs font-semibold text-ink-900">{value}</dd>
    </div>
  )
}

export default function PropertyDetail() {
  const { id } = useParams()
  const property = getProperty(id)
  const { openContact } = useContact()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [photoIndex, setPhotoIndex] = useState(0)
  const [mediaTab, setMediaTab] = useState('photos')

  const payment = property?.payment
  const isRent = property?.status === 'For Rent'
  const estimatedMonthly = useMemo(() => {
    if (!property || isRent) return 0
    const downPayment = property.price * ((payment.downPaymentPct || 30) / 100)
    return monthlyPayment(
      property.price - downPayment,
      payment.interestRate || 0,
      Math.max(payment.installmentMonths || 36, 12),
    )
  }, [isRent, payment, property])

  if (!property) return <NotFound />

  const company = getCompany(property.companyId)
  const agent = getAgent(property.agentIds[0])
  const propertyLawyers = property.lawyerIds.map(getLawyer).filter(Boolean)
  const saved = isFavorite(property.id)

  const similar = properties
    .filter(
      (item) =>
        item.id !== property.id &&
        (item.location.area === property.location.area || item.type === property.type),
    )
    .slice(0, 3)

  const pricePerSqm = Math.round(property.price / property.area)
  const location = property.location

  const verdict =
    property.neighborhood.walkScore >= 80
      ? 'You can handle most daily errands on foot or with a short ride.'
      : property.neighborhood.walkScore >= 65
        ? 'A car or ride-hailing helps, but the basics are close.'
        : 'A car is recommended for daily life and commuting.'

  const areaSurroundings = getAreaSurroundings(property.location.neighborhoodId)
  const roadWalk = Math.max(1, Math.round(property.neighborhood.mainRoadKm * 12))
  const peakDelay = getPeakDelay(property.neighborhood.traffic)
  const primaryTransport = property.neighborhood.amenities
    .filter((amenity) => amenity.category === 'Transport')
    .map((amenity) => ({
      name: amenity.name,
      type: 'Nearest stop',
      km: amenity.km,
      walk: amenity.walk,
    }))
  const extraTerminals = areaSurroundings.terminals.filter(
    (terminal) => !primaryTransport.some((stop) => stop.name === terminal.name),
  )
  const terminals = [...primaryTransport, ...extraTerminals].slice(0, 3)
  const parkingAmenities = property.amenities.filter((amenity) => /parking/i.test(amenity))
  const visitorParking = parkingAmenities.some((amenity) => /visitor/i.test(amenity))
  const parkingType =
    parkingAmenities.find((amenity) => /covered|underground|secure/i.test(amenity)) ||
    `${property.parking} on-site bay${property.parking === 1 ? '' : 's'}`

  const moveInCost =
    (payment.advanceMonths || 3) * property.price + property.price + (payment.serviceCharge || 0)

  const contactAgent = (intent = 'Message agent') =>
    openContact({
      name: agent.name,
      role: `${agent.title} · ${company.name}`,
      phone: agent.phone,
      email: agent.email,
      photo: agent.photo,
      context: `${property.title} · ${formatPrice(property)}`,
      intent,
      defaultMessage: `Hello ${agent.name.split(' ')[0]}, I’m interested in ${property.title}. Could we arrange a viewing and discuss the payment plan?`,
      responseTime: agent.responseTime,
    })

  const contactLawyer = (lawyer) =>
    openContact({
      name: lawyer.name,
      role: `${lawyer.title} · ${lawyer.firm}`,
      phone: lawyer.phone,
      email: lawyer.email,
      photo: lawyer.photo,
      context: `Legal review for ${property.title}`,
      intent: 'Book a legal consultation',
      defaultMessage: `Hello ${lawyer.name.split(' ')[0]}, I would like a legal review of ${property.title}, including title verification and the sale contract.`,
      responseTime: 'under one day',
    })

  return (
    <>
      <div className="border-b border-ink-100 bg-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-ink-500">
            <Link to="/" className="hover:text-ink-900">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/browse" className="hover:text-ink-900">
              {isRent ? 'Rent' : 'Buy'}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-ink-800">{property.location.area}</span>
          </div>
          <Link to="/browse" className="inline-flex items-center gap-1 font-semibold text-ink-600 hover:text-ink-900">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to results
          </Link>
        </div>
      </div>

      <section className="bg-white pb-8 pt-6">
        <div className="container-x">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    'rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide',
                    isRent ? 'bg-ink-900 text-white' : 'bg-brand-700 text-white',
                  )}
                >
                  {property.status}
                </span>
                <span className="chip-brand">
                  <Box className="h-3 w-3" /> 3D tour
                </span>
                {property.legal.verified ? (
                  <span className="chip-gold">
                    <ShieldCheck className="h-3 w-3" /> Title verified
                  </span>
                ) : null}
                <span className="chip">{property.type}</span>
              </div>
              <h1 className="display-2 mt-3 text-balance">{property.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-500">
                <MapPin className="h-4 w-4 text-ink-500" />
                {property.location.address} · {property.location.area}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-display text-3xl font-bold tracking-tight text-ink-950">
                {formatPrice(property)}
              </p>
              <p className="mt-1 text-xs font-medium text-brand-700">
                {paymentHeadline(property)}
              </p>
              <p className="mt-1 text-xs text-ink-500">
                {formatETB(pricePerSqm)} / m²
              </p>
              <button
                type="button"
                data-primary-action
                onClick={() => contactAgent()}
                className="btn btn-primary mt-3 w-full sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                Contact agent
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex rounded-full border border-ink-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setMediaTab('photos')}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
                      mediaTab === 'photos' ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900',
                    )}
                  >
                    Photos
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaTab('map')}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
                      mediaTab === 'map' ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900',
                    )}
                  >
                    Location map
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavorite(property.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition',
                    saved
                      ? 'border-brand-200 bg-brand-50 text-brand-800'
                      : 'border-ink-200 text-ink-600 hover:border-ink-300 hover:text-ink-900',
                  )}
                  aria-pressed={saved}
                >
                  <Heart className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
                  {saved ? 'Saved' : 'Save'}
                </button>
              </div>

              <div className="mt-3 overflow-hidden rounded-2xl border border-ink-100 bg-ink-100">
                {mediaTab === 'photos' ? (
                  <div className="relative">
                    <div className="relative aspect-[16/10] w-full">
                      <img
                        src={property.images[photoIndex]}
                        alt={`${property.title} — photo ${photoIndex + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent" />
                      <div className="absolute left-3 top-3 flex gap-2">
                        <span className="rounded-full bg-ink-950/75 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
                          {photoIndex + 1} / {property.images.length}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPhotoIndex((index) => (index - 1 + property.images.length) % property.images.length)}
                        className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink-900 shadow-md transition hover:bg-white"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhotoIndex((index) => (index + 1) % property.images.length)}
                        className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink-900 shadow-md transition hover:bg-white"
                        aria-label="Next photo"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <a
                        href="#tour"
                        className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-brand-700"
                      >
                        <Box className="h-4 w-4" />
                        Open 3D walkthrough
                      </a>
                      <span className="absolute bottom-3 right-3 rounded-full bg-ink-950/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                        Floor {property.floor || 'G'} · {property.totalFloors} floors
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 bg-white p-2">
                      {property.images.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => setPhotoIndex(index)}
                          className={cn(
                            'relative aspect-[4/3] overflow-hidden rounded-lg ring-2 transition',
                            photoIndex === index ? 'ring-brand-500' : 'ring-transparent hover:ring-ink-200',
                          )}
                          aria-label={`View photo ${index + 1}`}
                        >
                          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <PropertyMap
                    properties={[property]}
                    focus={{ lat: location.lat, lng: location.lng, zoom: 14 }}
                    selectedId={property.id}
                    zoom={14}
                    height={470}
                    showRadius
                  />
                )}
              </div>
            </div>

            <aside className="lg:sticky lg:top-[92px] lg:self-start">
              <div className="card p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                      {isRent ? 'Monthly rent' : 'Asking price'}
                    </p>
                    <p className="font-display text-2xl font-bold text-ink-950">
                      {formatPrice(property)}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-brand-700">
                      {paymentHeadline(property)}
                    </p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Building2 className="h-5 w-5" />
                  </span>
                </div>

                {!isRent ? (
                  <p className="mt-3 rounded-lg bg-ink-50 px-3 py-2 text-xs text-ink-600">
                    Illustrative installment from{' '}
                    <span className="font-semibold text-ink-900">
                      {formatETB(Math.round(estimatedMonthly))}/mo
                    </span>{' '}
                    after an estimated {payment.downPaymentPct}% down.
                  </p>
                ) : (
                  <p className="mt-3 rounded-lg bg-ink-50 px-3 py-2 text-xs text-ink-600">
                    Move-in cost approx.{' '}
                    <span className="font-semibold text-ink-900">{formatETB(moveInCost)}</span> incl.
                    advance, deposit and service charge.
                  </p>
                )}

                <div className="mt-4 grid grid-cols-3 divide-x divide-ink-100 border-t border-ink-100 pt-3 text-center">
                  <div>
                    <BedDouble className="mx-auto h-4 w-4 text-ink-500" />
                    <p className="mt-1 text-sm font-bold text-ink-900">{property.bedrooms}</p>
                    <p className="text-xs text-ink-500">Beds</p>
                  </div>
                  <div>
                    <Bath className="mx-auto h-4 w-4 text-ink-500" />
                    <p className="mt-1 text-sm font-bold text-ink-900">{property.bathrooms}</p>
                    <p className="text-xs text-ink-500">Baths</p>
                  </div>
                  <div>
                    <Maximize className="mx-auto h-4 w-4 text-ink-500" />
                    <p className="mt-1 text-sm font-bold text-ink-900">{property.area}</p>
                    <p className="text-xs text-ink-500">m²</p>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <button type="button" onClick={() => contactAgent()} className="btn btn-primary w-full">
                    <Mail className="h-4 w-4" />
                    Contact agent
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => contactLawyer(propertyLawyers[0])}
                      className="btn btn-ghost"
                    >
                      <Scale className="h-4 w-4" />
                      Ask a lawyer
                    </button>
                    <button
                      type="button"
                      onClick={() => contactAgent('Request a viewing')}
                      className="btn btn-ghost"
                    >
                      <CalendarClock className="h-4 w-4" />
                      Book viewing
                    </button>
                  </div>
                </div>

                {agent ? (
                  <div className="mt-4 border-t border-ink-100 pt-4">
                    <div className="flex items-center gap-2.5">
                      <img src={agent.photo} alt={agent.name} className="h-10 w-10 rounded-full object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-ink-900">{agent.name}</p>
                        <p className="truncate text-xs text-ink-500">
                          {company.name} · ★ {agent.rating}
                        </p>
                      </div>
                      <span className="rounded-full bg-white px-2 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                        {agent.responseTime}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      <a
                        href={`tel:${agent.phone.replace(/\s/g, '')}`}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-white py-1.5 text-xs font-semibold text-ink-700 ring-1 ring-ink-100 hover:bg-ink-50"
                      >
                        <Phone className="h-3 w-3" /> Call
                      </a>
                      <a
                        href={`mailto:${agent.email}`}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-white py-1.5 text-xs font-semibold text-ink-700 ring-1 ring-ink-100 hover:bg-ink-50"
                      >
                        <Mail className="h-3 w-3" /> Email
                      </a>
                    </div>
                  </div>
                ) : null}

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-500">
                  <span className="flex items-center gap-1.5">
                    <Ruler className="h-3.5 w-3.5 text-ink-500" />
                    Floor {property.floor || 'G'} of {property.totalFloors}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarClock className="h-3.5 w-3.5 text-ink-500" />
                    Built {property.yearBuilt}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-ink-500" />
                    {property.furnished}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-ink-500" />
                    {property.parking} parking
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <nav className="sticky top-[70px] z-30 border-y border-ink-100 bg-white/95 backdrop-blur">
        <div className="container-x no-scrollbar flex items-center gap-1 overflow-x-auto py-2.5 text-xs">
          {anchorLinks.map(([label, target]) => (
            <a
              key={target}
              href={`#${target}`}
              className="whitespace-nowrap rounded-full px-3 py-1.5 font-medium text-ink-500 transition hover:bg-ink-50 hover:text-ink-900"
            >
              {label}
            </a>
          ))}
          <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-800 sm:flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            {property.legal.titleStatus}
          </span>
        </div>
      </nav>

      <section id="overview" className="anchor-offset section bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <h2 className="display-3 mt-2">A home built around how you actually live.</h2>
              <p className="mt-4 max-w-prose text-sm leading-relaxed text-ink-600">{property.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {property.highlights.map((highlight) => (
                <div key={highlight} className="rounded-xl border border-brand-100 bg-brand-50/60 p-4">
                  <CheckCircle2 className="h-4 w-4 text-brand-600" />
                  <p className="mt-2 text-xs font-semibold leading-relaxed text-brand-900">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-display text-lg font-semibold text-ink-950">Amenities</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 rounded-lg border border-ink-100 bg-sand-50 px-3 py-2 text-xs text-ink-700"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-brand-600" />
                  {amenity}
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-ink-100 bg-ink-950 p-4 text-white">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-300">
                <Box className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">Want to see the exact layout?</p>
                <p className="mt-0.5 text-xs text-ink-300">
                  Open the interactive 3D tour and explore every room, furniture layout and floor.
                </p>
              </div>
              <a href="#tour" className="btn btn-white btn-sm shrink-0">
                Open 3D
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <h3 className="font-display text-base font-semibold text-ink-950">Property facts</h3>
              <dl className="mt-2">
                <FactRow label="Type" value={property.type} />
                <FactRow label="Status" value={property.status} />
                <FactRow label="Floor" value={`${property.floor || 'Ground'} of ${property.totalFloors}`} />
                <FactRow label="Built" value={property.yearBuilt} />
                <FactRow label="Furnishing" value={property.furnished} />
                <FactRow label="Parking" value={`${property.parking} bays`} />
                <FactRow label="Area" value={`${formatNumber(property.area)} m²`} />
                <FactRow label="Price / m²" value={formatETB(pricePerSqm)} />
              </dl>
            </div>

            {company ? (
              <Link to={`/browse?company=${company.id}`} className="card block p-5 transition hover:border-ink-200 hover:shadow-sm">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl text-sm font-bold text-white"
                    style={{
                      backgroundColor: company.accent,
                      backgroundImage: 'linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35))',
                    }}
                  >
                    {company.initials}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                      Developer
                    </p>
                    <p className="font-display text-sm font-semibold text-ink-950">{company.name}</p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 text-ink-500" />
                </div>
                <p className="mt-3 line-clamp-3 max-w-md text-xs leading-relaxed text-ink-500">
                  {company.description}
                </p>
                <div className="mt-3 flex items-center gap-3 text-xs text-ink-500">
                  <span>★ {company.rating}</span>
                  <span>{company.projects} projects</span>
                  <span>Since {company.founded}</span>
                </div>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section id="tour" className="anchor-offset section bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Main selling point"
            title="Walk the exact apartment — before you visit."
            subtitle="Spin the model, select rooms, hide the furniture and switch between the apartment and the building to see exactly where your floor sits."
          />
          <div className="mt-6">
            <Apartment3D property={property} />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              ['Room-by-room', 'Check dimensions, doors and balconies.'],
              ['Floor & orientation', 'See how the unit sits in the tower.'],
              ['Furniture toggle', 'Judge the empty space, not the styling.'],
            ].map(([title, detail]) => (
              <div key={title} className="flex items-start gap-3 rounded-xl border border-ink-100 bg-white p-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <Box className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink-900">{title}</p>
                  <p className="mt-0.5 text-xs text-ink-500">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="surroundings" className="anchor-offset section bg-white">
        <div className="container-x">
          <SectionHeading
            title="What the address means day to day."
            subtitle="Traffic, the main road, the nearest transport and where the car goes — estimated for this building and its immediate streets."
          />

          <div className="mt-8 overflow-hidden rounded-xl border border-ink-200 bg-white">
            <div className="grid divide-y divide-ink-200 md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-900">
                    <Route className="h-4 w-4 text-brand-600" />
                    Traffic &amp; main road
                  </span>
                  <span className="chip">{property.neighborhood.traffic}</span>
                </div>
                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-ink-500">Main road</dt>
                    <dd className="text-right font-semibold text-ink-900">
                      {property.neighborhood.mainRoadName}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Distance</dt>
                    <dd className="font-semibold text-ink-900">
                      {property.neighborhood.mainRoadKm} km
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Walk to the road</dt>
                    <dd className="font-semibold text-ink-900">~{roadWalk} min</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Peak delay</dt>
                    <dd className="font-semibold text-ink-900">+{peakDelay}</dd>
                  </div>
                </dl>
                <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-ink-500">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-500" />
                  Typical weekday pattern, not a live traffic feed.
                </p>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-900">
                    <Bus className="h-4 w-4 text-brand-600" />
                    Nearest transport
                  </span>
                  <span className="chip">Transit {property.neighborhood.transitScore}</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {terminals.map((terminal) => (
                    <li key={terminal.name} className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink-900">{terminal.name}</p>
                        <p className="mt-0.5 text-xs text-ink-500">{terminal.type}</p>
                      </div>
                      <span className="shrink-0 text-right text-xs font-medium text-ink-600">
                        {terminal.km} km
                        <span className="block text-ink-500">
                          {terminal.walk ? `${terminal.walk} min walk` : 'drive'}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-900">
                    <Car className="h-4 w-4 text-brand-600" />
                    Parking
                  </span>
                  <span className="chip">
                    {property.parking} bay{property.parking === 1 ? '' : 's'}
                  </span>
                </div>
                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-ink-500">On-site</dt>
                    <dd className="text-right font-semibold text-ink-900">{parkingType}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-500">Visitor parking</dt>
                    <dd className="font-semibold text-ink-900">
                      {visitorParking ? 'Yes' : 'Not listed'}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-500">
                  Nearest public parking
                </p>
                <ul className="mt-1.5 space-y-1.5 text-xs text-ink-600">
                  {areaSurroundings.parking.slice(0, 2).map((lot) => (
                    <li key={lot.name} className="flex items-start justify-between gap-3">
                      <span className="min-w-0">{lot.name}</span>
                      <span className="shrink-0 text-ink-500">{lot.km} km</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="payment" className="anchor-offset section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Money, in the open"
            title={isRent ? 'Know exactly what moving in costs.' : 'Choose a payment route that fits your life.'}
            subtitle={
              isRent
                ? 'Advance rent, deposit and service charge are disclosed up front — no surprise move-in invoice.'
                : 'Compare cash, developer installments and bank mortgages. Every listing shows the deposit, term and rate assumptions.'
            }
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div>
              {isRent ? (
                <div className="card p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                      Cost to move in
                    </p>
                    <span className="chip-gold">Rental</span>
                  </div>
                  <p className="mt-2 font-display text-3xl font-bold text-ink-950">
                    {formatETB(moveInCost)}
                  </p>
                  <dl className="mt-4 space-y-2 text-xs">
                    <div className="flex justify-between border-b border-ink-100 pb-2">
                      <dt className="text-ink-500">Monthly rent</dt>
                      <dd className="font-semibold text-ink-900">{formatETB(property.price)}</dd>
                    </div>
                    <div className="flex justify-between border-b border-ink-100 pb-2">
                      <dt className="text-ink-500">{payment.advanceMonths || 3} months’ advance</dt>
                      <dd className="font-semibold text-ink-900">
                        {formatETB((payment.advanceMonths || 3) * property.price)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-ink-100 pb-2">
                      <dt className="text-ink-500">Security deposit (1 month)</dt>
                      <dd className="font-semibold text-ink-900">{formatETB(property.price)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ink-500">Service charge (first month)</dt>
                      <dd className="font-semibold text-ink-900">
                        {formatETB(payment.serviceCharge || 0)}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 rounded-xl bg-sand-50 p-3 text-xs leading-relaxed text-ink-500">
                    {payment.note}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {payment.methods.map((method) => {
                    const icons = { Cash: Wallet, 'Bank transfer': Landmark, Installments: CalendarClock, Mortgage: Landmark }
                    const Icon = icons[method] || Wallet
                    return (
                      <div key={method} className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-sand-50 p-4">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-ink-100">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink-900">
                            {method === 'Installments'
                              ? `${payment.downPaymentPct}% down · ${payment.installmentMonths} months`
                              : method === 'Mortgage'
                                ? 'Bank mortgage accepted'
                                : method}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-ink-500">
                            {method === 'Cash'
                              ? 'Pay in full at contract signing or on transfer.'
                              : method === 'Bank transfer'
                                ? 'Transfer to the developer or escrow account with receipts.'
                                : method === 'Installments'
                                  ? `Balance financed at ${payment.interestRate}% annual interest.`
                                  : `Pre-approval accepted from ${payment.partners.join(', ')}.`}
                          </p>
                        </div>
                      </div>
                    )
                  })}

                  <div className="rounded-2xl border border-ink-100 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                      Developer note
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{payment.note}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {payment.partners.map((partner) => (
                        <span key={partner} className="chip">
                          <Landmark className="h-3 w-3" /> {partner}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-100">
                    <div className="flex items-center gap-2">
                      <Scale className="h-4 w-4 text-brand-700" />
                      <p className="text-xs font-semibold text-brand-900">
                        Before you pay a deposit
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-800">
                      Have a lawyer check the sale contract, payment schedule and late-handover
                      clause. Betach can introduce you to a verified property lawyer.
                    </p>
                    <button
                      type="button"
                      onClick={() => contactLawyer(propertyLawyers[0])}
                      className="link-arrow mt-2 text-brand-800"
                    >
                      Talk to a property lawyer
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {isRent ? (
              <div className="card overflow-hidden">
                <div className="bg-gradient-to-br from-ink-950 to-ink-800 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                    Rental snapshot
                  </p>
                  <p className="mt-2 font-display text-4xl font-bold">{formatETB(property.price)}</p>
                  <p className="text-sm text-ink-300">per month</p>
                </div>
                <div className="space-y-3 p-5 text-xs">
                  <div className="flex justify-between border-b border-ink-100 pb-2">
                    <span className="text-ink-500">Advance</span>
                    <span className="font-semibold text-ink-900">{payment.advanceMonths || 3} months</span>
                  </div>
                  <div className="flex justify-between border-b border-ink-100 pb-2">
                    <span className="text-ink-500">Service charge</span>
                    <span className="font-semibold text-ink-900">{formatETB(payment.serviceCharge || 0)}/mo</span>
                  </div>
                  <div className="flex justify-between border-b border-ink-100 pb-2">
                    <span className="text-ink-500">Furnishing</span>
                    <span className="font-semibold text-ink-900">{property.furnished}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-500">Available</span>
                    <span className="font-semibold text-brand-700">Now</span>
                  </div>
                  <p className="rounded-xl bg-sand-50 p-3 text-xs leading-relaxed text-ink-500">
                    Rent is paid by bank transfer or cash with receipts. Tenants are encouraged to
                    register the lease and keep a signed inventory of fixtures.
                  </p>
                  <button type="button" onClick={() => contactAgent('Request a viewing')} className="btn btn-primary w-full">
                    Request a viewing
                  </button>
                </div>
              </div>
            ) : (
              <PaymentCalculator
                price={property.price}
                initialDownPct={payment.downPaymentPct || 30}
                initialMonths={payment.installmentMonths || 36}
                initialRate={payment.interestRate || 0}
                title="This home · payment planner"
                note={payment.note}
              />
            )}
          </div>
        </div>
      </section>

      <section id="utilities" className="anchor-offset section bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Daily life, disclosed"
            title="Water, power and the things that decide your week."
            subtitle="Addis buildings do not all run the same. These are the systems that keep this home comfortable — and what happens when the city has other plans."
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-600">
                  <Droplets className="h-5 w-5" />
                </span>
                <span className="chip-brand">{property.utilities.water.daysPerWeek} days/week</span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-ink-950">Water supply</h3>
              <p className="mt-1 text-xs text-ink-500">{property.utilities.water.source}</p>
              <div className="mt-4">
                <MetricBar
                  label="Reliability score"
                  value={property.utilities.water.reliability}
                  hint={scoreLabel(property.utilities.water.reliability)}
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-ink-50 p-2.5">
                  <p className="text-ink-500">Reserve tank</p>
                  <p className="mt-0.5 font-semibold text-ink-900">
                    {formatNumber(property.utilities.water.tankLiters)} L
                  </p>
                </div>
                <div className="rounded-lg bg-ink-50 p-2.5">
                  <p className="text-ink-500">Supply days</p>
                  <p className="mt-0.5 font-semibold text-ink-900">
                    {property.utilities.water.daysPerWeek} / week
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-500">
                {property.utilities.water.note}
              </p>
            </div>

            <div className="card p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-100 text-gold-700">
                  <Zap className="h-5 w-5" />
                </span>
                <span className={cn('chip', property.utilities.power.generator ? 'chip-brand' : '')}>
                  {property.utilities.power.generator
                    ? `${property.utilities.power.generatorKva} kVA generator`
                    : 'No generator'}
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-ink-950">Electricity & backup</h3>
              <p className="mt-1 text-xs text-ink-500">
                {property.utilities.power.inverter ? 'Grid + generator + inverter backup' : 'Grid + building generator'}
              </p>
              <div className="mt-4">
                <MetricBar
                  label="Grid reliability"
                  value={property.utilities.power.reliability}
                  hint={`${property.utilities.power.loadShedding} load-shedding risk`}
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-ink-50 p-2.5">
                  <p className="text-ink-500">Generator</p>
                  <p className="mt-0.5 font-semibold text-ink-900">
                    {property.utilities.power.generator ? 'Installed' : 'None'}
                  </p>
                </div>
                <div className="rounded-lg bg-ink-50 p-2.5">
                  <p className="text-ink-500">Inverter</p>
                  <p className="mt-0.5 font-semibold text-ink-900">
                    {property.utilities.power.inverter ? 'Yes' : 'No'}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-500">
                {property.utilities.power.note}
              </p>
            </div>

            <div className="card p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Wifi className="h-5 w-5" />
                </span>
                <span className="chip">Connected</span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-ink-950">Connectivity & building services</h3>
              <p className="mt-1 text-xs text-ink-500">Internet, lifts, security and waste</p>
              <div className="mt-4 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2 rounded-lg bg-ink-50 px-2.5 py-2">
                  <span className="flex items-center gap-1.5 text-ink-500">
                    <Wifi className="h-3.5 w-3.5" /> Internet
                  </span>
                  <span className="text-right font-semibold text-ink-900">
                    {property.utilities.internet.join(' · ')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg bg-ink-50 px-2.5 py-2">
                  <span className="flex items-center gap-1.5 text-ink-500">
                    <ArrowUpDown className="h-3.5 w-3.5" /> Lifts
                  </span>
                  <span className="text-right font-semibold text-ink-900">{property.utilities.elevator}</span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg bg-ink-50 px-2.5 py-2">
                  <span className="flex items-center gap-1.5 text-ink-500">
                    <ShieldCheck className="h-3.5 w-3.5" /> Security
                  </span>
                  <span className="text-right font-semibold text-ink-900">{property.utilities.security}</span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg bg-ink-50 px-2.5 py-2">
                  <span className="flex items-center gap-1.5 text-ink-500">
                    <Trash2 className="h-3.5 w-3.5" /> Waste
                  </span>
                  <span className="text-right font-semibold text-ink-900">{property.utilities.waste}</span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-500">
                Service charges cover shared systems. Confirm the current amount and history before
                signing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="neighborhood" className="anchor-offset section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="The street & the city"
            title="What is actually around the building."
            subtitle="Shops, cafés, hospitals, schools, transport and the main road — with honest walking and driving times."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5">
              <PropertyMap
                properties={[property]}
                focus={{ lat: location.lat, lng: location.lng, zoom: 14 }}
                selectedId={property.id}
                zoom={14}
                height={430}
                showRadius
              />
            </div>

            <div className="space-y-4">
              <div className="card p-5">
                <div className="grid grid-cols-2 gap-4">
                  <MetricBar label="Walk score" value={property.neighborhood.walkScore} hint={scoreLabel(property.neighborhood.walkScore)} />
                  <MetricBar label="Transit score" value={property.neighborhood.transitScore} hint={scoreLabel(property.neighborhood.transitScore)} />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-lg bg-ink-50 p-2.5">
                    <p className="text-ink-500">Main road</p>
                    <p className="mt-0.5 font-semibold text-ink-900">
                      {property.neighborhood.mainRoadKm} km
                    </p>
                  </div>
                  <div className="rounded-lg bg-ink-50 p-2.5">
                    <p className="text-ink-500">Traffic</p>
                    <p className="mt-0.5 font-semibold text-ink-900">
                      {property.neighborhood.traffic}
                    </p>
                  </div>
                  <div className="rounded-lg bg-ink-50 p-2.5">
                    <p className="text-ink-500">Main road</p>
                    <p className="mt-0.5 truncate font-semibold text-ink-900">
                      {property.neighborhood.mainRoadName}
                    </p>
                  </div>
                </div>
                <div className="mt-4 border-t border-ink-100 pt-3">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-brand-900">
                    <MapPin className="h-3.5 w-3.5" />
                    Can I get around?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-brand-800">{verdict}</p>
                </div>
              </div>

              <div className="card p-5">
                <h3 className="font-display text-base font-semibold text-ink-950">Commute times</h3>
                <div className="mt-2 space-y-2">
                  {property.neighborhood.commute.map((trip) => (
                    <div key={trip.to} className="flex items-center justify-between gap-3 border-b border-ink-100 py-2 last:border-0">
                      <div className="flex items-center gap-2">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink-50 text-ink-500">
                          <Bus className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="text-xs font-medium text-ink-800">{trip.to}</p>
                          <p className="text-xs text-ink-500">{trip.km} km · {trip.mode}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-ink-900">{trip.minutes} min</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-display text-lg font-semibold text-ink-950">Within reach</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {property.neighborhood.amenities.map((amenity) => {
                const Icon = categoryIcons[amenity.category] || MapPin
                return (
                  <div
                    key={`${amenity.category}-${amenity.name}`}
                    className="flex items-start gap-3 rounded-xl border border-ink-100 bg-sand-50 p-3.5"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-brand-700 ring-1 ring-ink-100">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-ink-900">{amenity.name}</p>
                      <p className="mt-0.5 text-xs uppercase tracking-wider text-ink-500">
                        {amenity.category}
                      </p>
                    </div>
                    <span className="shrink-0 text-right text-xs font-medium text-ink-500">
                      {amenity.km} km
                      {amenity.walk ? (
                        <span className="block text-ink-500">{amenity.walk} min walk</span>
                      ) : (
                        <span className="block text-ink-500">drive</span>
                      )}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="legal" className="anchor-offset section bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="The Ethiopian legal environment"
            title="Buy with your eyes open."
            subtitle="Title status, ownership type, required documents and the contracts you will sign — plus a licensed property lawyer to check them for you."
            action="Full legal guide"
            actionTo="/legal"
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <div className="card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                        Title status
                      </p>
                      <p className="font-display text-base font-semibold text-ink-950">
                        {property.legal.titleStatus}
                      </p>
                    </div>
                  </div>
                  <span className="chip-brand">
                    <CheckCircle2 className="h-3 w-3" /> Verified
                  </span>
                </div>
                <div className="mt-4 grid gap-3 border-t border-ink-100 pt-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-ink-500">Ownership type</p>
                    <p className="mt-0.5 text-xs font-semibold text-ink-900">{property.legal.ownership}</p>
                  </div>
                  <div>
                    <p className="text-xs text-ink-500">Location</p>
                    <p className="mt-0.5 text-xs font-semibold text-ink-900">
                      {property.location.subcity}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-500">{property.legal.note}</p>
              </div>

              <div className="card p-5">
                <h3 className="font-display text-base font-semibold text-ink-950">
                  Documents to request
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {property.legal.documents.map((document) => (
                    <div key={document} className="flex items-center gap-2 rounded-lg border border-ink-100 bg-sand-50 px-3 py-2 text-xs text-ink-700">
                      <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-brand-600" />
                      {document}
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-5">
                <h3 className="font-display text-base font-semibold text-ink-950">
                  Contracts you will sign
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {property.legal.contracts.map((contract) => (
                    <span key={contract} className="chip">
                      <Scale className="h-3 w-3" /> {contract}
                    </span>
                  ))}
                </div>
                <p className="mt-3 rounded-lg bg-gold-100 p-3 text-xs leading-relaxed text-gold-700">
                  General guidance, not legal advice. Always have an independent Ethiopian lawyer
                  verify the title and review the contract before you pay a deposit.
                </p>
              </div>
            </div>

            <div>
              <div className="card p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-ink-950">
                    Verified property lawyers
                  </h3>
                  <Link to="/lawyers" className="text-xs font-semibold text-brand-700 hover:text-brand-800">
                    View all
                  </Link>
                </div>
                <div className="mt-3 divide-y divide-ink-100">
                  {propertyLawyers.map((lawyer) => (
                    <div key={lawyer.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <img src={lawyer.photo} alt={lawyer.name} className="h-11 w-11 rounded-full object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink-900">{lawyer.name}</p>
                          <p className="truncate text-xs text-ink-500">{lawyer.firm}</p>
                          <div className="mt-1 flex items-center gap-2 text-xs text-ink-500">
                            <span className="font-semibold text-gold-700">★ {lawyer.rating}</span>
                            <span>{lawyer.experience} yrs</span>
                            <span>{lawyer.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {lawyer.specialties.slice(0, 2).map((item) => (
                          <span key={item} className="chip text-xs">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => contactLawyer(lawyer)}
                          className="rounded-lg bg-ink-900 py-1.5 text-xs font-semibold text-white hover:bg-ink-800"
                        >
                          Book consultation
                        </button>
                        <a
                          href={`tel:${lawyer.phone.replace(/\s/g, '')}`}
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-ink-200 py-1.5 text-xs font-semibold text-ink-700 hover:bg-ink-50"
                        >
                          <Phone className="h-3 w-3" /> Call
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-500">
                  Fees from {propertyLawyers[0]?.consultationFee}. Betach does not take a cut of
                  legal fees.
                </p>
              </div>

              <div className="mt-4 rounded-2xl bg-ink-950 p-5 text-white">
                <ShieldCheck className="h-5 w-5 text-brand-300" />
                <p className="mt-2 font-display text-sm font-semibold">Not sure what to ask?</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-300">
                  Read our plain-language guide to Ethiopian title checks, contracts, taxes and
                  off-plan purchases.
                </p>
                <Link to="/legal" className="link-arrow mt-2 text-brand-300">
                  Open the legal guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="anchor-offset section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Talk to the people behind the home"
            title="One agent. One lawyer. No run-around."
            subtitle="Ask about availability, negotiate the payment plan and get the title checked — without chasing five different phone numbers."
          />

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {agent ? (
              <div className="card overflow-hidden">
                <div className="grid sm:grid-cols-[160px_1fr]">
                  <img src={agent.photo} alt={agent.name} className="h-44 w-full object-cover sm:h-full" />
                  <div className="p-5">
                    <span className="chip-brand">
                      <CheckCircle2 className="h-3 w-3" /> Verified agent
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink-950">{agent.name}</h3>
                    <p className="text-xs text-ink-500">{agent.title} · {company.name}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-500">{agent.bio}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="chip">★ {agent.rating} · {agent.reviews} reviews</span>
                      <span className="chip">Replies {agent.responseTime}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <button type="button" onClick={() => contactAgent()} className="btn btn-primary btn-sm">
                        Message agent
                      </button>
                      <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="btn btn-ghost btn-sm">
                        <Phone className="h-3.5 w-3.5" /> Call
                      </a>
                      <a href={`mailto:${agent.email}`} className="btn btn-ghost btn-sm">
                        <Mail className="h-3.5 w-3.5" /> Email
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {company ? (
              <div className="card p-5">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-xl text-sm font-bold text-white"
                    style={{
                      backgroundColor: company.accent,
                      backgroundImage: 'linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35))',
                    }}
                  >
                    {company.initials}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                      Developer
                    </p>
                    <h3 className="font-display text-lg font-semibold text-ink-950">{company.name}</h3>
                    <p className="text-xs text-ink-500">{company.tagline}</p>
                  </div>
                </div>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-500">{company.description}</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-sand-50 p-2.5">
                    <p className="font-display text-lg font-semibold text-ink-900">{company.projects}</p>
                    <p className="text-xs text-ink-500">Projects</p>
                  </div>
                  <div className="rounded-lg bg-sand-50 p-2.5">
                    <p className="font-display text-lg font-semibold text-ink-900">{company.rating}</p>
                    <p className="text-xs text-ink-500">Rating</p>
                  </div>
                  <div className="rounded-lg bg-sand-50 p-2.5">
                    <p className="font-display text-lg font-semibold text-ink-900">{company.founded}</p>
                    <p className="text-xs text-ink-500">Founded</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {company.areas.map((area) => (
                    <span key={area} className="chip">{area}</span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link to={`/browse?company=${company.id}`} className="btn btn-primary btn-sm">
                    View developer homes
                  </Link>
                  <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="btn btn-ghost btn-sm">
                    <Phone className="h-3.5 w-3.5" /> {company.phone}
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {similar.length > 0 ? (
        <section className="section bg-sand-50">
          <div className="container-x">
            <SectionHeading
              eyebrow="Keep exploring"
              title="Similar homes in Addis."
              action="Browse all"
              actionTo="/browse"
            />
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
