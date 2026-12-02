import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Box,
  Car,
  ChevronDown,
  Droplets,
  LayoutGrid,
  Map as MapIcon,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Wallet,
  Zap,
} from 'lucide-react'
import PropertyCard from '../components/PropertyCard'
import PropertyMap from '../components/PropertyMap'
import { companies } from '../data/companies'
import { properties } from '../data/properties'
import { neighborhoodsForSelect } from '../lib/format'

const saleBudgets = [
  { id: 'any', label: 'Any price', min: '', max: '' },
  { id: 's1', label: 'Up to ETB 10M', min: '', max: '10000000' },
  { id: 's2', label: 'ETB 10M – 20M', min: '10000000', max: '20000000' },
  { id: 's3', label: 'ETB 20M – 35M', min: '20000000', max: '35000000' },
  { id: 's4', label: 'ETB 35M – 55M', min: '35000000', max: '55000000' },
  { id: 's5', label: 'ETB 55M+', min: '55000000', max: '' },
]

const rentBudgets = [
  { id: 'any', label: 'Any rent', min: '', max: '' },
  { id: 'r1', label: 'Up to ETB 70K/mo', min: '', max: '70000' },
  { id: 'r2', label: 'ETB 70K – 100K/mo', min: '70000', max: '100000' },
  { id: 'r3', label: 'ETB 100K – 150K/mo', min: '100000', max: '150000' },
  { id: 'r4', label: 'ETB 150K+/mo', min: '150000', max: '' },
]

const features = [
  { id: '3d', label: '3D tour', icon: Box },
  { id: 'verified', label: 'Verified title', icon: ShieldCheck },
  { id: 'generator', label: 'Backup generator', icon: Zap },
  { id: 'water', label: 'Strong water supply', icon: Droplets },
  { id: 'parking', label: 'Parking', icon: Car },
  { id: 'installment', label: 'Installment plan', icon: Wallet },
]

const sortOptions = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'newest', label: 'Newest builds' },
  { id: 'area-desc', label: 'Largest area' },
]

function rangeValue(budgets, minPrice, maxPrice) {
  const found = budgets.find(
    (budget) => (budget.min || '') === (minPrice || '') && (budget.max || '') === (maxPrice || ''),
  )
  return found?.id || 'any'
}

export default function Browse() {
  const [params, setParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const [view, setView] = useState('list')

  const status = params.get('status') || 'For Sale'
  const location = params.get('location') || ''
  const type = params.get('type') || ''
  const company = params.get('company') || ''
  const beds = params.get('beds') || ''
  const baths = params.get('baths') || ''
  const minArea = params.get('minArea') || ''
  const keyword = params.get('q') || ''
  const sort = params.get('sort') || 'recommended'
  const selectedFeatures = (params.get('features') || '').split(',').filter(Boolean)

  const budgets = status === 'For Rent' ? rentBudgets : saleBudgets
  const budget = rangeValue(budgets, params.get('minPrice'), params.get('maxPrice'))

  const update = (updates) => {
    const next = new URLSearchParams(params)
    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '' || value === 'any') {
        next.delete(key)
      } else {
        next.set(key, value)
      }
    })
    setParams(next, { replace: true })
  }

  const reset = () => {
    setParams(new URLSearchParams(), { replace: true })
  }

  const toggleFeature = (id) => {
    const next = selectedFeatures.includes(id)
      ? selectedFeatures.filter((item) => item !== id)
      : [...selectedFeatures, id]
    update({ features: next.join(',') })
  }

  const onBudgetChange = (id) => {
    const selected = budgets.find((item) => item.id === id)
    update({ minPrice: selected?.min || '', maxPrice: selected?.max || '' })
  }

  const onStatusChange = (nextStatus) => {
    update({ status: nextStatus === 'For Sale' ? '' : nextStatus, minPrice: '', maxPrice: '' })
  }

  const filtered = useMemo(() => {
    const minPrice = Number(params.get('minPrice') || 0)
    const maxPrice = Number(params.get('maxPrice') || 0)

    const result = properties.filter((property) => {
      if (status !== 'All' && property.status !== status) return false
      if (location && property.location.area !== location) return false
      if (type && property.type !== type) return false
      if (company && property.companyId !== company) return false
      if (beds && property.bedrooms < Number(beds)) return false
      if (baths && property.bathrooms < Number(baths)) return false
      if (minArea && property.area < Number(minArea)) return false
      if (minPrice && property.price < minPrice) return false
      if (maxPrice && property.price > maxPrice) return false
      if (keyword) {
        const haystack = `${property.title} ${property.location.area} ${property.location.address} ${property.description}`.toLowerCase()
        if (!haystack.includes(keyword.toLowerCase())) return false
      }
      if (selectedFeatures.includes('3d') && !property.tour) return false
      if (selectedFeatures.includes('verified') && !property.legal.verified) return false
      if (selectedFeatures.includes('generator') && !property.utilities.power.generator) return false
      if (selectedFeatures.includes('water') && property.utilities.water.reliability < 80) return false
      if (selectedFeatures.includes('parking') && property.parking < 1) return false
      if (
        selectedFeatures.includes('installment') &&
        !property.payment.methods.includes('Installments')
      )
        return false
      return true
    })

    const sorted = [...result]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'newest') sorted.sort((a, b) => b.yearBuilt - a.yearBuilt)
    else if (sort === 'area-desc') sorted.sort((a, b) => b.area - a.area)
    else
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1
        return b.yearBuilt - a.yearBuilt
      })

    return sorted
  }, [params, status, location, type, company, beds, baths, minArea, keyword, sort, selectedFeatures])

  const areaLabel = location ? ` in ${location}` : ' in Addis Ababa'
  const title =
    status === 'For Rent'
      ? `Homes for rent${areaLabel}`
      : status === 'All'
        ? `Homes${areaLabel}`
        : `Homes for sale${areaLabel}`

  const activeFilterCount =
    [location, type, company, beds, baths, minArea, keyword, params.get('minPrice'), params.get('maxPrice')]
      .filter(Boolean).length + selectedFeatures.length

  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <div className="container-x py-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Addis Ababa marketplace</p>
              <h1 className="display-2 mt-2">{title}</h1>
              <p className="mt-2 text-sm text-ink-500">
                <span className="font-semibold text-ink-800">{filtered.length}</span> verified{' '}
                {filtered.length === 1 ? 'home' : 'homes'}
                {company ? ` from ${companies.find((item) => item.id === company)?.name}` : ''} · 3D
                tours, utility data and legal status on every listing.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden rounded-full border border-ink-200 bg-white p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setView('list')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    view === 'list' ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView('map')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    view === 'map' ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  Map
                </button>
              </div>
              <button type="button" onClick={() => setShowFilters((value) => !value)} className="btn btn-ghost btn-sm sm:hidden">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-ink-100 bg-sand-50/60 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-full border border-ink-200 bg-white p-0.5">
                {['For Sale', 'For Rent', 'All'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onStatusChange(option)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      status === option
                        ? 'bg-brand-700 text-white'
                        : 'text-ink-500 hover:text-ink-900'
                    }`}
                  >
                    {option === 'For Sale' ? 'Buy' : option === 'For Rent' ? 'Rent' : 'All'}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[180px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  value={keyword}
                  onChange={(event) => update({ q: event.target.value })}
                  placeholder="Search Bole, CMC, villa, Sunshine…"
                  className="input pl-9"
                  aria-label="Search listings"
                />
              </div>

              <select
                value={sort}
                onChange={(event) => update({ sort: event.target.value === 'recommended' ? '' : event.target.value })}
                className="select w-auto min-w-[170px]"
                aria-label="Sort homes"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>

              <button type="button" onClick={reset} className="btn btn-ghost btn-sm" title="Clear filters">
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              <select value={location} onChange={(event) => update({ location: event.target.value })} className="select" aria-label="Filter by location">
                {neighborhoodsForSelect.map((option) => (
                  <option key={option} value={option === 'Any location' ? '' : option}>
                    {option}
                  </option>
                ))}
              </select>

              <select value={type} onChange={(event) => update({ type: event.target.value })} className="select" aria-label="Filter by property type">
                <option value="">Any type</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
              </select>

              <select value={company} onChange={(event) => update({ company: event.target.value })} className="select" aria-label="Filter by developer">
                <option value="">All developers</option>
                {companies.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <select value={budget} onChange={(event) => onBudgetChange(event.target.value)} className="select" aria-label="Filter by budget">
                {budgets.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>

              <select value={beds} onChange={(event) => update({ beds: event.target.value })} className="select" aria-label="Filter by bedrooms">
                <option value="">Any beds</option>
                <option value="1">1+ bed</option>
                <option value="2">2+ beds</option>
                <option value="3">3+ beds</option>
                <option value="4">4+ beds</option>
              </select>

              <select value={baths} onChange={(event) => update({ baths: event.target.value })} className="select" aria-label="Filter by bathrooms">
                <option value="">Any baths</option>
                <option value="1">1+ bath</option>
                <option value="2">2+ baths</option>
                <option value="3">3+ baths</option>
                <option value="4">4+ baths</option>
              </select>
            </div>

            {(showFilters || activeFilterCount > 0) && (
              <div className="mt-3 border-t border-ink-200/70 pt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-500">
                    Must-haves
                  </span>
                  {features.map((feature) => {
                    const Icon = feature.icon
                    const active = selectedFeatures.includes(feature.id)
                    return (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => toggleFeature(feature.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium transition ${
                          active
                            ? 'border-brand-600 bg-brand-700 text-white'
                            : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:text-ink-900'
                        }`}
                        aria-pressed={active}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {feature.label}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-500">
                    Minimum area
                  </span>
                  {['', '80', '100', '130', '160'].map((value) => (
                    <button
                      key={value || 'any'}
                      type="button"
                      onClick={() => update({ minArea: value })}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                        minArea === value
                          ? 'border-ink-900 bg-ink-900 text-white'
                          : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
                      }`}
                    >
                      {value ? `${value}+ m²` : 'Any'}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          {view === 'map' ? (
            <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="grid gap-5 sm:grid-cols-2">
                {filtered.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              <div className="lg:sticky lg:top-[92px] lg:self-start">
                <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-sm">
                  <PropertyMap properties={filtered} height={520} />
                </div>
                <p className="mt-2 px-1 text-[11px] text-ink-400">
                  {filtered.length} homes · click a price pin to preview the listing
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-sand-100 text-ink-400">
                <Search className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold text-ink-900">
                No homes match those filters
              </h2>
              <p className="mt-2 max-w-sm text-sm text-ink-500">
                Try widening your budget, choosing another neighbourhood, or removing a must-have
                such as a generator or strong water supply.
              </p>
              <button type="button" onClick={reset} className="btn btn-primary mt-5">
                Clear all filters
              </button>
            </div>
          ) : null}

          {view === 'map' ? (
            <button
              type="button"
              onClick={() => setView('list')}
              className="btn btn-ghost mt-5 lg:hidden"
            >
              <LayoutGrid className="h-4 w-4" />
              Back to grid view
            </button>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-4 text-xs text-ink-500">
            <p>
              Want alerts when a matching home is listed?{' '}
              <Link to="/agents" className="font-semibold text-brand-700 hover:text-brand-800">
                Ask a local agent
              </Link>
            </p>
            <Link to="/legal" className="link-arrow">
              Understand the legal steps
              <ChevronDown className="h-4 w-4 -rotate-90" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
