import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  Building2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Star,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { useContact } from '../components/ContactModal'
import { agents } from '../data/agents'
import { getCompany } from '../data/companies'
import { cn } from '../lib/format'

const areas = ['All areas', ...Array.from(new Set(agents.flatMap((agent) => agent.areas)))]

function AgentCard({ agent, onContact }) {
  const company = getCompany(agent.companyId)

  return (
    <article className="card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(6,21,35,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
        <img
          src={agent.photo}
          alt={agent.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/0 to-transparent" />
        {agent.verified ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-800 shadow-sm">
            <BadgeCheck className="h-3 w-3" /> Verified
          </span>
        ) : null}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink-950/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
          <Star className="h-3 w-3 fill-gold-400 text-gold-400" /> {agent.rating}
        </span>
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <p className="font-display text-lg font-semibold leading-tight">{agent.name}</p>
          <p className="text-[11px] text-ink-200">{agent.title}</p>
        </div>
      </div>

      <div className="p-4">
        <p className="flex items-center gap-1.5 text-xs font-medium text-ink-600">
          <Building2 className="h-3.5 w-3.5 text-ink-400" />
          {company?.name || 'Independent advisor'}
        </p>
        <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-ink-500">{agent.bio}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {agent.specialties.slice(0, 3).map((item) => (
            <span key={item} className="chip text-[10px]">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3 text-[10px] text-ink-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {agent.areas[0]}
          </span>
          <span>{agent.experience} yrs</span>
          <span>{agent.deals} deals</span>
          <span className="ml-auto text-brand-700">{agent.responseTime}</span>
        </div>

        <div className="mt-3 grid grid-cols-[1fr_auto_auto] gap-1.5">
          <button type="button" onClick={() => onContact(agent)} className="btn btn-primary btn-sm">
            <MessageSquare className="h-3.5 w-3.5" /> Message
          </button>
          <a
            href={`tel:${agent.phone.replace(/\s/g, '')}`}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:bg-ink-50 hover:text-ink-900"
            aria-label={`Call ${agent.name}`}
          >
            <Phone className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${agent.email}`}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:bg-ink-50 hover:text-ink-900"
            aria-label={`Email ${agent.name}`}
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Agents() {
  const [area, setArea] = useState('All areas')
  const [query, setQuery] = useState('')
  const { openContact } = useContact()

  const openAgent = (agent) => {
    const company = getCompany(agent.companyId)
    openContact({
      name: agent.name,
      role: `${agent.title} · ${company?.name || 'Betach'}`,
      phone: agent.phone,
      email: agent.email,
      photo: agent.photo,
      context: `Agent enquiry · ${agent.areas.join(', ')}`,
      intent: 'Message agent',
      defaultMessage: `Hello ${agent.name.split(' ')[0]}, I’d like to discuss homes in ${agent.areas[0]} and your current listings.`,
      responseTime: agent.responseTime,
    })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return agents.filter((agent) => {
      const matchesArea = area === 'All areas' || agent.areas.includes(area)
      const matchesQuery =
        !q ||
        agent.name.toLowerCase().includes(q) ||
        agent.title.toLowerCase().includes(q) ||
        agent.specialties.some((item) => item.toLowerCase().includes(q)) ||
        agent.areas.some((item) => item.toLowerCase().includes(q))
      return matchesArea && matchesQuery
    })
  }, [area, query])

  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pb-14 pt-16 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative">
          <p className="eyebrow text-brand-300">Local expertise</p>
          <h1 className="display-1 mt-3 max-w-3xl text-balance">
            Talk to an agent who knows the building, not just the listing.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">
            Every Betach advisor is verified and rated by real buyers. Ask about water supply,
            payment plans, handover timelines and the street — then book a viewing in the same chat.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-ink-200">
            <span className="chip-dark">{agents.length} verified agents</span>
            <span className="chip-dark">Average {agents.reduce((sum, agent) => sum + agent.rating, 0).toFixed(1)} / 5</span>
            <span className="chip-dark">Replies in under 4 hours</span>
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
                placeholder="Search by name or specialty"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search agents"
              />
            </div>
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
              {areas.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setArea(option)}
                  className={cn(
                    'whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                    area === option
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
            {filtered.length} {filtered.length === 1 ? 'advisor' : 'advisors'} available
          </p>

          {filtered.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((agent) => (
                <AgentCard key={agent.id} agent={agent} onContact={openAgent} />
              ))}
            </div>
          ) : (
            <div className="card mt-6 p-10 text-center">
              <p className="font-display text-lg font-semibold text-ink-900">No agents match that search.</p>
              <p className="mt-1 text-sm text-ink-500">Try another area or clear the keyword.</p>
              <button
                type="button"
                onClick={() => {
                  setArea('All areas')
                  setQuery('')
                }}
                className="btn btn-ghost mt-4"
              >
                Reset filters
              </button>
            </div>
          )}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink-950 p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-semibold">Are you a property advisor?</p>
              <p className="mt-1 max-w-md text-sm text-ink-300">
                Join the Betach network to reach serious buyers with 3D-first listings and verified
                legal support.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openContact({
                  name: 'Betach partnerships',
                  role: 'Agent network',
                  intent: 'Join as an agent',
                  context: 'I’d like to apply to the Betach agent network.',
                  defaultMessage: 'Hello, I am a property advisor and would like to join Betach.',
                  email: 'partners@betach.et',
                  phone: '+251 91 100 0000',
                  responseTime: 'two business days',
                  initials: 'BT',
                })
              }
              className="btn btn-white"
            >
              Apply to join
            </button>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-100 bg-white py-10">
        <div className="container-x flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <SectionHeading
            eyebrow="Need legal clarity too?"
            title="Pair your agent with an independent lawyer."
            className="max-w-xl"
          />
          <Link to="/lawyers" className="btn btn-primary shrink-0">
            Meet property lawyers
          </Link>
        </div>
      </section>
    </>
  )
}
