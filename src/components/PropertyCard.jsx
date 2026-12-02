import { Link } from 'react-router-dom'
import { ArrowUpRight, Bath, BedDouble, Box, Heart, Maximize, MapPin } from 'lucide-react'
import { useFavorites } from '../lib/FavoritesProvider'
import { getCompany } from '../data/companies'
import { cn, formatPrice, paymentHeadline } from '../lib/format'

export default function PropertyCard({ property, className }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const saved = isFavorite(property.id)
  const company = getCompany(property.companyId)

  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-ink-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-[0_24px_60px_-24px_rgba(6,21,35,0.35)]',
        className,
      )}
    >
      <Link to={`/property/${property.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
          <img
            src={property.images[0]}
            alt={property.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-ink-950/0 to-ink-950/10" />

          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm',
                property.status === 'For Sale'
                  ? 'bg-ink-950/90 text-white'
                  : 'bg-white/95 text-ink-900',
              )}
            >
              {property.status}
            </span>
            {property.featured ? (
              <span className="rounded-full bg-gold-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-950 shadow-sm">
                Featured
              </span>
            ) : null}
          </div>

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-950/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
              <Box className="h-3 w-3 text-brand-300" />
              3D tour
            </span>
            {property.legal.verified ? (
              <span className="hidden items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-800 backdrop-blur sm:inline-flex">
                Title verified
              </span>
            ) : null}
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleFavorite(property.id)}
        className={cn(
          'absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full shadow-sm ring-1 transition',
          saved
            ? 'bg-brand-600 text-white ring-brand-500'
            : 'bg-white/90 text-ink-600 ring-white/50 hover:bg-white hover:text-ink-900',
        )}
        aria-label={saved ? 'Remove from saved homes' : 'Save home'}
        aria-pressed={saved}
      >
        <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
      </button>

      <div className="p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-ink-950">
              {formatPrice(property)}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-brand-700">
              {paymentHeadline(property)}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-ink-50 px-2 py-1 text-[10px] font-semibold text-ink-500">
            {property.type}
          </span>
        </div>

        <Link to={`/property/${property.id}`} className="mt-3 block">
          <h3 className="line-clamp-1 font-display text-[15px] font-semibold text-ink-900 transition group-hover:text-brand-800">
            {property.title}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-ink-500">
            <MapPin className="h-3.5 w-3.5 text-ink-400" />
            {property.location.area}, {property.location.subcity}
          </p>
        </Link>

        <div className="mt-3 flex items-center gap-4 border-t border-ink-100 pt-3 text-xs text-ink-600">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-ink-400" />
            {property.bedrooms} bed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-ink-400" />
            {property.bathrooms} bath
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-ink-400" />
            {property.area} m²
          </span>
          <span className="ml-auto hidden items-center gap-1 text-[11px] font-semibold text-ink-500 group-hover:text-brand-700 sm:inline-flex">
            {company?.initials}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  )
}
