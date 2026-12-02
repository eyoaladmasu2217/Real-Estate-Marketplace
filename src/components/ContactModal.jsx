import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Mail, Phone, X } from 'lucide-react'
import { initials } from '../lib/format'

const ContactContext = createContext(null)

export function ContactProvider({ children }) {
  const [request, setRequest] = useState(null)
  const [sent, setSent] = useState(false)

  const openContact = useCallback((payload) => {
    setSent(false)
    setRequest(payload)
  }, [])

  const closeContact = useCallback(() => setRequest(null), [])

  const value = useMemo(
    () => ({ openContact, closeContact, request }),
    [openContact, closeContact, request],
  )

  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactModal request={request} sent={sent} setSent={setSent} onClose={closeContact} />
    </ContactContext.Provider>
  )
}

export function useContact() {
  const context = useContext(ContactContext)
  if (!context) throw new Error('useContact must be used inside ContactProvider')
  return context
}

function ContactModal({ request, sent, setSent, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  useEffect(() => {
    if (!request) return undefined
    setForm({
      name: '',
      phone: '',
      email: '',
      message: request.defaultMessage || '',
    })
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [request, onClose])

  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <AnimatePresence>
      {request ? (
      <motion.div
        key="contact-modal"
        className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div
          className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
          className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          initial={{ y: 40, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-500 shadow-sm ring-1 ring-ink-100 transition hover:text-ink-900"
            aria-label="Close contact form"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid gap-0 md:grid-cols-[0.85fr_1.15fr]">
            <div className="relative overflow-hidden bg-ink-950 p-6 text-white md:p-7">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-2xl" />
              <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-gold-500/10 blur-2xl" />
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-300">
                  Connect with Betach
                </p>
                <div className="mt-5 flex items-center gap-3">
                  {request.photo ? (
                    <img
                      src={request.photo}
                      alt=""
                      className="h-14 w-14 rounded-2xl object-cover ring-2 ring-white/20"
                    />
                  ) : (
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/20 text-lg font-bold text-brand-200 ring-1 ring-white/15">
                      {request.initials || initials(request.name || 'Betach')}
                    </div>
                  )}
                  <div>
                    <p id="contact-title" className="font-display text-lg font-semibold">
                      {request.name}
                    </p>
                    <p className="text-sm text-ink-200">{request.role}</p>
                  </div>
                </div>

                {request.context ? (
                  <div className="mt-5 rounded-2xl bg-white/10 p-3 text-xs text-ink-100 ring-1 ring-white/10">
                    <span className="block text-[10px] uppercase tracking-wider text-ink-300">
                      Regarding
                    </span>
                    {request.context}
                  </div>
                ) : null}

                {request.phone || request.email ? (
                  <div className="mt-5 space-y-2 text-sm">
                    {request.phone ? (
                      <a
                        href={`tel:${request.phone.replace(/\s/g, '')}`}
                        className="flex items-center gap-2 text-ink-100 transition hover:text-white"
                      >
                        <Phone className="h-4 w-4 text-brand-300" />
                        {request.phone}
                      </a>
                    ) : null}
                    {request.email ? (
                      <a
                        href={`mailto:${request.email}`}
                        className="flex items-center gap-2 break-all text-ink-100 transition hover:text-white"
                      >
                        <Mail className="h-4 w-4 text-brand-300" />
                        {request.email}
                      </a>
                    ) : null}
                  </div>
                ) : null}

                <p className="mt-6 text-xs leading-relaxed text-ink-300">
                  This demo form shows how buyer, agent and lawyer conversations would be captured.
                  In production, requests route to verified professionals with response-time SLAs.
                </p>
              </div>
            </div>

            <div className="p-6 md:p-7">
              {sent ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">
                    Request sent
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-ink-500">
                    {request.name} will usually respond within {request.responseTime || 'a few hours'}.
                    We’ve also copied the details to your Betach inbox.
                  </p>
                  <button type="button" onClick={onClose} className="btn btn-primary mt-6">
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-700">
                      {request.intent || 'Send a message'}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-ink-900">
                      Start the conversation
                    </h3>
                    <p className="mt-1 text-sm text-ink-500">
                      Share how you’d like to be reached. No spam, no hidden fees.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="label">Full name</span>
                      <input
                        required
                        className="input mt-1.5"
                        placeholder="Abebe Tesfaye"
                        value={form.name}
                        onChange={(event) => setForm({ ...form, name: event.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className="label">Phone</span>
                      <input
                        required
                        className="input mt-1.5"
                        placeholder="+251 9…"
                        value={form.phone}
                        onChange={(event) => setForm({ ...form, phone: event.target.value })}
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="label">Email</span>
                    <input
                      type="email"
                      required
                      className="input mt-1.5"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                    />
                  </label>

                  <label className="block">
                    <span className="label">Message</span>
                    <textarea
                      rows={3}
                      className="input mt-1.5 resize-none"
                      value={form.message}
                      onChange={(event) => setForm({ ...form, message: event.target.value })}
                    />
                  </label>

                  <button type="submit" className="btn btn-primary w-full">
                    Send request
                  </button>
                  <p className="text-center text-[11px] leading-relaxed text-ink-400">
                    By sending, you agree to be contacted by the selected professional. Betach does
                    not charge buyers for introductions.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
