import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Phone, Plus, X } from 'lucide-react'
import Logo from './Logo'
import { useFavorites } from '../lib/FavoritesProvider'
import { useContact } from './ContactModal'
import { cn } from '../lib/format'

const links = [
  { label: 'Buy', to: '/browse?status=For%20Sale', status: 'For Sale' },
  { label: 'Rent', to: '/browse?status=For%20Rent', status: 'For Rent' },
  { label: 'Agents', to: '/agents' },
  { label: 'Lawyers', to: '/lawyers' },
  { label: 'Companies', to: '/companies' },
  { label: 'Legal guide', to: '/legal' },
]

function isLinkActive(item, pathname, search) {
  if (item.status) {
    if (pathname !== '/browse') return false
    const current = new URLSearchParams(search).get('status')
    if (!current) return item.status === 'For Sale'
    return current === item.status
  }
  return pathname === item.to || pathname.startsWith(`${item.to}/`)
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { count } = useFavorites()
  const { openContact } = useContact()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100/80 bg-white/90 backdrop-blur-xl">
      <div className="container-x flex h-[70px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((item) => {
            const active = isLinkActive(item, location.pathname, location.search)
            return (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm font-medium transition',
                  active
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/saved"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink-500 transition hover:bg-ink-50 hover:text-ink-900"
            aria-label={`Saved homes (${count})`}
          >
            <Heart className="h-[18px] w-[18px]" />
            {count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[9px] font-bold text-white">
                {count}
              </span>
            ) : null}
          </Link>
          <a
            href="tel:+251911000000"
            className="grid h-10 w-10 place-items-center rounded-full text-ink-500 transition hover:bg-ink-50 hover:text-ink-900"
            aria-label="Call Betach"
          >
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            onClick={() =>
              openContact({
                name: 'Betach listings team',
                role: 'List your property',
                intent: 'List your property',
                context: 'I’d like Betach to market my property.',
                defaultMessage: 'Hello, I would like to list a property on Betach.',
                phone: '+251 91 100 0000',
                email: 'list@betach.et',
                responseTime: 'one business day',
                initials: 'BT',
              })
            }
            className="btn btn-dark btn-sm ml-1"
          >
            <Plus className="h-3.5 w-3.5" />
            List property
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/saved"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink-600 transition hover:bg-ink-50"
            aria-label={`Saved homes (${count})`}
          >
            <Heart className="h-[18px] w-[18px]" />
            {count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[9px] font-bold text-white">
                {count}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 text-ink-800"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-ink-100 bg-white lg:hidden"
          >
            <div className="container-x space-y-1 py-4">
              {links.map((item) => {
                const active = isLinkActive(item, location.pathname, location.search)
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={cn(
                      'block rounded-xl px-3 py-2.5 text-sm font-medium',
                      active ? 'bg-brand-50 text-brand-800' : 'text-ink-700 hover:bg-ink-50',
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openContact({
                      name: 'Betach listings team',
                      role: 'List your property',
                      intent: 'List your property',
                      context: 'I’d like Betach to market my property.',
                      defaultMessage: 'Hello, I would like to list a property on Betach.',
                      phone: '+251 91 100 0000',
                      email: 'list@betach.et',
                      responseTime: 'one business day',
                      initials: 'BT',
                    })
                  }
                  className="btn btn-dark flex-1"
                >
                  <Plus className="h-4 w-4" />
                  List property
                </button>
                <a href="tel:+251911000000" className="btn btn-ghost" aria-label="Call Betach">
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
