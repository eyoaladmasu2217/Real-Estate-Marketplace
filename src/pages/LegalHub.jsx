import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  FileCheck2,
  Globe2,
  Layers,
  ReceiptText,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { useContact } from '../components/ContactModal'
import {
  contractTypes,
  documentChecklist,
  legalFaqs,
  legalGuides,
} from '../data/legal'
import { cn } from '../lib/format'

const guideIcons = {
  shield: ShieldCheck,
  file: FileCheck2,
  receipt: ReceiptText,
  building: Building2,
  layers: Layers,
  globe: Globe2,
}

export default function LegalHub() {
  const [openGuide, setOpenGuide] = useState('title')
  const [openFaq, setOpenFaq] = useState(0)
  const { openContact } = useContact()

  const askLawyer = () =>
    openContact({
      name: 'Betach legal desk',
      role: 'Verified property lawyers',
      intent: 'Get matched with a lawyer',
      context: 'I need help with a property transaction in Addis Ababa.',
      defaultMessage:
        'Hello, I would like to be matched with an independent property lawyer for a purchase in Addis Ababa.',
      email: 'legal@betach.et',
      phone: '+251 91 100 0000',
      responseTime: 'under one day',
      initials: 'BT',
    })

  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pb-14 pt-16 text-white">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative">
          <p className="eyebrow text-brand-300">The Ethiopian legal environment</p>
          <h1 className="display-1 mt-3 max-w-3xl text-balance">
            Understand the paperwork before you fall in love with the apartment.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">
            Leasehold land, condominium titles, off-plan contracts, transfer tax and diaspora power
            of attorney — explained in plain language, with a licensed lawyer one click away.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-ink-200">
            <span className="chip-dark">{legalGuides.length} guides</span>
            <span className="chip-dark">{contractTypes.length} contract types</span>
            <span className="chip-dark">{documentChecklist.length}-point checklist</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link to="/lawyers" className="btn btn-primary">
              <Scale className="h-4 w-4" />
              Browse property lawyers
            </Link>
            <button type="button" onClick={askLawyer} className="btn btn-white">
              Ask the legal desk
            </button>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Start here"
            title="Six things to get right."
            subtitle="Every guide below targets a real decision you will face in an Addis Ababa purchase. Open one to see the checklist."
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-3">
              {legalGuides.map((guide) => {
                const Icon = guideIcons[guide.icon] || ShieldCheck
                const open = openGuide === guide.id
                return (
                  <div
                    key={guide.id}
                    className={cn(
                      'overflow-hidden rounded-2xl border bg-white transition',
                      open ? 'border-brand-200 shadow-sm' : 'border-ink-100',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenGuide(open ? null : guide.id)}
                      className="flex w-full items-start gap-3 p-4 text-left"
                      aria-expanded={open}
                    >
                      <span
                        className={cn(
                          'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                          open ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700',
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                            {guide.category}
                          </span>
                          <span className="text-[10px] text-ink-400">· {guide.readTime}</span>
                        </span>
                        <span className="mt-0.5 block font-display text-sm font-semibold text-ink-950">
                          {guide.title}
                        </span>
                        {!open ? (
                          <span className="mt-1 block line-clamp-2 text-[11px] leading-relaxed text-ink-500">
                            {guide.summary}
                          </span>
                        ) : null}
                      </span>
                      <ChevronDown
                        className={cn(
                          'mt-1 h-4 w-4 shrink-0 text-ink-400 transition-transform',
                          open && 'rotate-180',
                        )}
                      />
                    </button>
                    {open ? (
                      <div className="border-t border-ink-100 px-4 pb-4 pt-3">
                        <p className="text-xs leading-relaxed text-ink-600">{guide.summary}</p>
                        <ul className="mt-3 space-y-2">
                          {guide.points.map((point) => (
                            <li key={point} className="flex items-start gap-2 text-[11px] leading-relaxed text-ink-600">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                              {point}
                            </li>
                          ))}
                        </ul>
                        <Link to="/lawyers" className="link-arrow mt-3 text-xs">
                          Have a lawyer check this for me
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>

            <div className="space-y-4">
              <div className="card overflow-hidden">
                <div className="bg-gradient-to-br from-brand-700 to-brand-900 p-5 text-white">
                  <Sparkles className="h-5 w-5 text-brand-200" />
                  <p className="mt-2 font-display text-lg font-semibold">Documents to request</p>
                  <p className="mt-1 text-[11px] text-brand-100">
                    Ask for all of these before paying a deposit.
                  </p>
                </div>
                <ul className="space-y-1.5 p-4">
                  {documentChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[11px] text-ink-600">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                        <Check className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-gold-200 bg-gold-100 p-5">
                <Scale className="h-5 w-5 text-gold-700" />
                <p className="mt-2 font-display text-sm font-semibold text-gold-700">
                  Not legal advice
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-gold-700">
                  Laws, fees and procedures change. Treat this as general guidance and confirm every
                  step with a licensed Ethiopian lawyer and the relevant sub-city office.
                </p>
                <button type="button" onClick={askLawyer} className="btn btn-gold btn-sm mt-3">
                  Get matched with a lawyer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Contracts & documents"
            title="Know what each paper actually does."
            subtitle="Most transactions involve more than one agreement. Here is the short version of each."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contractTypes.map((contract) => (
              <div key={contract.name} className="card p-5">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink-50 text-ink-600">
                    <FileCheck2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-ink-950">{contract.name}</p>
                    <p className="text-[10px] text-ink-400">{contract.amharic}</p>
                  </div>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-ink-500">{contract.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Common questions"
              title="The questions buyers ask us most."
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              Can foreigners buy? Who pays transfer tax? Is a title deed enough? Start here, then
              speak to a lawyer about your specific case.
            </p>
            <button type="button" onClick={askLawyer} className="btn btn-primary mt-5">
              <Scale className="h-4 w-4" />
              Ask a lawyer
            </button>
          </div>

          <div className="space-y-2">
            {legalFaqs.map((faq, index) => {
              const open = openFaq === index
              return (
                <div
                  key={faq.q}
                  className={cn(
                    'overflow-hidden rounded-xl border bg-white transition',
                    open ? 'border-ink-200' : 'border-ink-100',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left"
                    aria-expanded={open}
                  >
                    <span className="min-w-0 flex-1 text-xs font-semibold text-ink-900">{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-ink-400 transition-transform',
                        open && 'rotate-180',
                      )}
                    />
                  </button>
                  {open ? (
                    <p className="border-t border-ink-100 px-4 py-3 text-[11px] leading-relaxed text-ink-600">
                      {faq.a}
                    </p>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink-950 py-12 text-white">
        <div className="container-x flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-brand-300">One click, independent advice</p>
            <h2 className="display-3 mt-2 text-white">A lawyer who works for you, not the seller.</h2>
            <p className="mt-2 max-w-lg text-sm text-ink-300">
              Title verification, contract review and registration — matched to your area and budget.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/lawyers" className="btn btn-primary">
              Meet the lawyers
            </Link>
            <Link to="/browse" className="btn btn-white">
              Browse homes
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
