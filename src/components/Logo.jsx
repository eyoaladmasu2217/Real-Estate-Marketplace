import { Link } from 'react-router-dom'
import { cn } from '../lib/format'

export default function Logo({ light = false, compact = false }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="Betach home">
      <span
        className={cn(
          'relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl shadow-sm ring-1 transition-transform group-hover:-translate-y-0.5',
          light ? 'bg-white/10 ring-white/25' : 'bg-brand-600 ring-brand-700',
        )}
      >
        <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
          <path d="M13 31.5 32 15l19 16.5V50a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V31.5Z" fill="#ffffff" />
          <path d="M25 52V36h14v16" fill="currentColor" className="text-brand-600" />
          <path d="M25 36h14" stroke="#8ebdff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className={cn('leading-none', light ? 'text-white' : 'text-ink-950')}>
        <span className="block font-display text-[19px] font-bold tracking-tight">Betach</span>
        {!compact ? (
          <span
            className={cn(
              'mt-1 block text-xs font-semibold uppercase tracking-[0.22em]',
              light ? 'text-ink-300' : 'text-ink-500',
            )}
          >
            Addis Ababa
          </span>
        ) : null}
      </span>
    </Link>
  )
}
