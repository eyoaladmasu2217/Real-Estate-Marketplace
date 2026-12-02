import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, MapPin, Search, Wallet } from 'lucide-react'
import { cn, neighborhoodsForSelect } from '../lib/format'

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

export default function SearchBar({ defaultStatus = 'For Sale', className }) {
  const navigate = useNavigate()
  const [status, setStatus] = useState(defaultStatus)
  const [location, setLocation] = useState('Any location')
  const [type, setType] = useState('Any type')
  const [budget, setBudget] = useState('any')

  const budgets = status === 'For Sale' ? saleBudgets : rentBudgets

  const onStatusChange = (next) => {
    setStatus(next)
    setBudget('any')
  }

  const submit = (event) => {
    event.preventDefault()
    const selected = budgets.find((item) => item.id === budget) || saleBudgets[0]
    const params = new URLSearchParams()
    params.set('status', status)
    if (location !== 'Any location') params.set('location', location)
    if (type !== 'Any type') params.set('type', type)
    if (selected.min) params.set('minPrice', selected.min)
    if (selected.max) params.set('maxPrice', selected.max)
    navigate(`/browse?${params.toString()}`)
  }

  return (
    <div className={cn('w-full', className)}>
      <div className="mb-3 inline-flex rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur">
        {['For Sale', 'For Rent'].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onStatusChange(option)}
            className={cn(
              'rounded-full px-4 py-1.5 text-xs font-semibold transition',
              status === option
                ? 'bg-white text-ink-950 shadow-sm'
                : 'text-white/80 hover:text-white',
            )}
          >
            {option === 'For Sale' ? 'Buy a home' : 'Rent a home'}
          </button>
        ))}
      </div>

      <form
        onSubmit={submit}
        className="grid gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-ink-950/20 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_auto]"
      >
        <div className="flex items-center gap-3 rounded-xl px-3 py-2 transition focus-within:bg-ink-50/60">
          <MapPin className="h-[18px] w-[18px] shrink-0 text-brand-600" />
          <div className="min-w-0 flex-1">
            <label htmlFor="search-location" className="label">
              Location
            </label>
            <select
              id="search-location"
              className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-ink-900 outline-none"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            >
              {neighborhoodsForSelect.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border-t border-ink-100 px-3 py-2 transition focus-within:bg-ink-50/60 sm:border-l sm:border-t-0 lg:border-l lg:border-t-0">
          <Building2 className="h-[18px] w-[18px] shrink-0 text-brand-600" />
          <div className="min-w-0 flex-1">
            <label htmlFor="search-type" className="label">
              Property type
            </label>
            <select
              id="search-type"
              className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-ink-900 outline-none"
              value={type}
              onChange={(event) => setType(event.target.value)}
            >
              <option>Any type</option>
              <option>Apartment</option>
              <option>Villa</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border-t border-ink-100 px-3 py-2 transition focus-within:bg-ink-50/60 sm:border-l sm:border-t-0">
          <Wallet className="h-[18px] w-[18px] shrink-0 text-brand-600" />
          <div className="min-w-0 flex-1">
            <label htmlFor="search-budget" className="label">
              {status === 'For Sale' ? 'Budget' : 'Monthly rent'}
            </label>
            <select
              id="search-budget"
              className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-ink-900 outline-none"
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
            >
              {budgets.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary h-full min-h-[52px] px-6">
          <Search className="h-4 w-4" />
          Search homes
        </button>
      </form>
    </div>
  )
}
