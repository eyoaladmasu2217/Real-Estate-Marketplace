import { Link } from 'react-router-dom'
import { Bath, BedDouble, Box, Heart, Maximize, MapPin } from 'lucide-react'
import { useFavorites } from '../lib/FavoritesProvider'
import { getCompany } from '../data/companies'
import { cn, formatPrice, paymentHeadline } from '../lib/format'

export default function PropertyCard({ property, className }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const saved = isFavorite(property.id)
  const company = getCompany(property.companyId)

  return (
    <article className={cn('group relative', className)}>
      <div className="relative overflow-hidden rounded-xl border border-ink-200 bg-ink-100">
        <Link to={`/property/${property.id}`} className="block">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={property.images[0]}
              alt={property.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </Link>

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink-800 shadow-sm ring-1 ring-black/5 backdrop-blur">
            {property.status === 'For Sale' ? 'For sale' : 'For rent'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
            <Box className="h-3 w-3" />
            3D tour
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(property.id)}
          className={cn(
            'absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full ring-1 transition',
            saved
              ? 'bg-brand-600 text-white ring-brand-600'
              : 'bg-white/95 text-ink-700 ring-black/5 hover:bg-white hover:text-ink-950',
          )}
          aria-label={saved ? 'Remove from saved homes' : 'Save home'}
          aria-pressed={saved}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
        </button>
      </div>

      <div className="pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-display text-xl font-semibold tracking-tight text-ink-950">
            {formatPrice(property)}
          </p>
          <span className="shrink-0 text-xs font-medium text-ink-500">
            {paymentHeadline(property)}
          </span>
        </div>

        <Link to={`/property/${property.id}`} className="mt-1 block">
          <h3 className="line-clamp-1 text-[15px] font-semibold text-ink-900 transition group-hover:text-brand-700">
            {property.title}
          </h3>
        </Link>

        <p className="mt-1 flex items-center gap-1 text-xs text-ink-500">
          <MapPin className="h-3.5 w-3.5 text-ink-500" />
          {property.location.area}, {property.location.subcity}
        </p>

        <div className="mt-2.5 flex items-center gap-3 border-t border-ink-100 pt-2.5 text-xs text-ink-600">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-ink-500" />
            {property.bedrooms} bed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-ink-500" />
            {property.bathrooms} bath
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-ink-500" />
            {property.area} m²
          </span>
          <span className="ml-auto hidden text-xs font-medium text-ink-500 sm:inline">
            {company?.initials}
          </span>
        </div>
      </div>
    </article>
  )
}
