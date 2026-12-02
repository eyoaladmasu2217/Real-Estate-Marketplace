import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Search, Sparkles } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'
import { useFavorites } from '../lib/FavoritesProvider'
import { properties } from '../data/properties'
import { formatETB } from '../lib/format'

export default function Saved() {
  const { favorites } = useFavorites()
  const saved = properties.filter((property) => favorites.includes(property.id))
  const forSale = saved.filter((property) => property.status === 'For Sale')
  const forRent = saved.filter((property) => property.status === 'For Rent')
  const saleValue = forSale.reduce((total, property) => total + property.price, 0)

  return (
    <section className="section bg-sand-50">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="display-2 mt-2 text-balance">Homes you saved.</h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-500">
              Saved homes live on this device, so you can come back and compare them later. Open a
              listing to book a viewing or ask the agent a question.
            </p>
          </div>
          <Link to="/browse" className="btn btn-primary shrink-0">
            <Search className="h-4 w-4" />
            Find more homes
          </Link>
        </div>

        {saved.length > 0 ? (
          <>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="card p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Saved homes
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ink-950">{saved.length}</p>
              </div>
              <div className="card p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  For sale
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ink-950">
                  {forSale.length}
                  <span className="ml-2 text-xs font-medium text-ink-500">
                    {saleValue > 0 ? formatETB(saleValue) : ''}
                  </span>
                </p>
              </div>
              <div className="card p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  For rent
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ink-950">{forRent.length}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">Want a second opinion?</p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    Ask a property lawyer to review the title and contract on any saved home.
                  </p>
                </div>
              </div>
              <Link to="/lawyers" className="btn btn-ghost btn-sm shrink-0">
                Talk to a lawyer
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </>
        ) : (
          <div className="card mt-8 p-10 text-center sm:p-14">
            <div className="flex items-center justify-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                <Heart className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-semibold text-ink-950">
                Nothing saved yet.
              </h2>
            </div>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
              Tap the heart on any listing to keep it here. Compare layouts, payment plans and
              neighbourhoods before you shortlist a viewing.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <Link to="/browse?status=For%20Sale" className="btn btn-primary">
                Browse homes for sale
              </Link>
              <Link to="/browse?status=For%20Rent" className="btn btn-ghost">
                Browse rentals
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
