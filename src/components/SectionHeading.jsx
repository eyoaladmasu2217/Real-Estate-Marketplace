import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '../lib/format'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  actionTo,
  align = 'left',
  light = false,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'sm:flex-col sm:items-center sm:text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? (
          <p className={cn('eyebrow', light && 'text-brand-300')}>{eyebrow}</p>
        ) : null}
        <h2 className={cn('display-2 mt-2 text-balance', light ? 'text-white' : 'text-ink-950')}>
          {title}
        </h2>
        {subtitle ? (
          <p
            className={cn(
              'mt-3 max-w-xl text-sm leading-relaxed sm:text-[15px]',
              light ? 'text-ink-300' : 'text-ink-500',
              align === 'center' && 'mx-auto',
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {action && actionTo ? (
        <Link to={actionTo} className={cn('link-arrow shrink-0', light && 'text-brand-300')}>
          {action}
          <ArrowRight className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  )
}
