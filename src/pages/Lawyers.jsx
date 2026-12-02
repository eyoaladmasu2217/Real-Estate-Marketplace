import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  Briefcase,
  Building,
  CalendarClock,
  Mail,
  MapPin,
  Phone,
  Scale,
  Search,
  Star,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { useContact } from '../components/ContactModal'
import { lawyers } from '../data/lawyers'
import { cn } from '../lib/format'

const specialties = [
  'All specialties',
  ...Array.from(new Set(lawyers.flatMap((lawyer) => lawyer.specialties))),
]

function LawyerCard({ lawyer, onContact }) {
  return (
    <article className="card flex flex-col p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(6,21,35,0.35)]">
      <div className="flex items-start gap-3">
        <img
          src={lawyer.photo}
          alt={lawyer.name}
          loading="lazy"
          className="h-16 w-16 rounded-2xl object-cover ring-2 ring-ink-100"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate font-display text-base font-semibold text-ink-950">{lawyer.name}</p>
            {lawyer.verified ? <BadgeCheck className="h-4 w-4 shrink-0 text-brand-600" /> : null}
          </div>
          <p className="truncate text-xs text-ink-500">{lawyer.title}</p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-ink-500">
            <Building className="h-3 w-3 shrink-0 text-ink-400" /> {lawyer.firm}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold-100 px-2 py-1 text-[10px] font-bold text-gold-700">
          <Star className="h-3 w-3 fill-gold-500 text-gold-500" /> {lawyer.rating}
        </span>
      </div>

      <p className="mt-3 line-clamp-3 text-[11px] leading-relaxed text-ink-500">{lawyer.bio}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {lawyer.specialties.map((item) => (
          <span key={item} className="chip text-[10px]">
            <Scale className="h-3 w-3" /> {item}
          </span>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] text-ink-500">
        <span className="flex items-center gap-1.5">
          <Briefcase className="h-3.5 w-3.5 text-ink-400" /> {lawyer.experience} yrs experience
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-ink-400" /> {lawyer.location}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarClock className="h-3.5 w-3.5 text-ink-400" /> {lawyer.consultationFee}
        </span>
        <span className="flex items-center gap-1.5">
          <Scale className="h-3.5 w-3.5 text-ink-400" /> {lawyer.reviews} reviews
        </span>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto_auto] gap-1.5 border-t border-ink-100 pt-3">
        <button type="button" onClick={() => onContact(lawyer)} className="btn btn-primary btn-sm">
          Book consultation
        </button>
        <a
          href={`tel:${lawyer.phone.replace(/\s/g, '')}`}
          className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:bg-ink-50 hover:text-ink-900"
          aria-label={`Call ${lawyer.name}`}
        >
          <Phone className="h-3.5 w-3.5" />
        </a>
        <a
          href={`mailto:${lawyer.email}`}
          className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:bg-ink-50 hover:text-ink-900"
          aria-label={`Email ${lawyer.name}`}
        >
          <Mail className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  )
}

export default function Lawyers() {
  const [specialty, setSpecialty] = useState('All specialties')
  const [query, setQuery] = useState('')
  const { openContact } = useContact()

  const openLawyer = (lawyer) =>
    openContact({
      name: lawyer.name,
      role: `${lawyer.title} · ${lawyer.firm}`,
      phone: lawyer.phone,
      email: lawyer.email,
      photo: lawyer.photo,
      context: `Legal consultation · ${lawyer.location}`,
      intent: 'Book a legal consultation',
      defaultMessage: `Hello ${lawyer.name.split(' ')[0]}, I would like a legal consultation about a property purchase in Addis Ababa.`,
      responseTime: 'under one day',
    })

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return lawyers.filter((lawyer) => {
      const matchesSpecialty =
        specialty === 'All specialties' || lawyer.specialties.includes(specialty)
      const matchesQuery =
        !q ||
        lawyer.name.toLowerCase().includes(q) ||
        lawyer.firm.toLowerCase().includes(q) ||
        lawyer.specialties.some((item) => item.toLowerCase().includes(q)) ||
        lawyer.location.toLowerCase().includes(q)
      return matchesSpecialty && matchesQuery
    })
  }, [specialty, query])

  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pb-14 pt-16 text-white">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="container-x relative">
          <p className="eyebrow text-brand-300">Independent legal cover</p>
          <h1 className="display-1 mt-3 max-w-3xl text-balance">
            A lawyer on your side before you sign anything.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">
            Title checks, contract review, tax planning and remote closing. These are licensed
            Ethiopian property lawyers — Betach does not take a cut of their fees.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-ink-200">
            <span className="chip-dark">{lawyers.length} verified lawyers</span>
            <span className="chip-dark">Bole · Kazanchis · Piassa · CMC</span>
            <span className="chip-dark">Diaspora & power of attorney</span>
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-x">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                className="input pl-10"
                placeholder="Search by name, firm or area"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search lawyers"
              />
            </div>
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
              {specialties.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSpecialty(option)}
                  className={cn(
                    'whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                    specialty === option
                      ? 'border-ink-900 bg-ink-900 text-white'
                      : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:text-ink-900',
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 text-xs text-ink-500">
            {filtered.length} {filtered.length === 1 ? 'lawyer' : 'lawyers'} available
          </p>

          {filtered.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((lawyer) => (
                <LawyerCard key={lawyer.id} lawyer={lawyer} onContact={openLawyer} />
              ))}
            </div>
          ) : (
            <div className="card mt-6 p-10 text-center">
              <p className="font-display text-lg font-semibold text-ink-900">No lawyers match that search.</p>
              <p className="mt-1 text-sm text-ink-500">Try another specialty or clear the keyword.</p>
              <button
                type="button"
                onClick={() => {
                  setSpecialty('All specialties')
                  setQuery('')
                }}
                className="btn btn-ghost mt-4"
              >
                Reset filters
              </button>
            </div>
          )}

          <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-100 p-5 text-[11px] leading-relaxed text-gold-700">
            <span className="font-semibold">Good to know:</span> the developer’s lawyer represents the
            developer, not you. An independent lawyer verifies the title, reviews the contract and
            explains the taxes before any money changes hands. Fees shown are indicative consultation
            ranges.
          </div>
        </div>
      </section>

      <section className="border-t border-ink-100 bg-white py-10">
        <div className="container-x flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <SectionHeading
            eyebrow="Understand the process"
            title="Read the plain-language Ethiopian buying guide."
            className="max-w-xl"
          />
          <Link to="/legal" className="btn btn-primary shrink-0">
            Open legal guide
          </Link>
        </div>
      </section>
    </>
  )
}
