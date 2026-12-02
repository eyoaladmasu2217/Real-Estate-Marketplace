import { useMemo, useState } from 'react'
import { Calculator, Info } from 'lucide-react'
import { formatETB, monthlyPayment } from '../lib/format'

export default function PaymentCalculator({
  price = 25000000,
  initialDownPct = 30,
  initialMonths = 36,
  initialRate = 9,
  title = 'Payment planner',
  note,
}) {
  const [downPct, setDownPct] = useState(initialDownPct)
  const [months, setMonths] = useState(Math.max(12, initialMonths || 36))
  const [rate, setRate] = useState(initialRate || 0)

  const { down, financed, monthly, total, interest } = useMemo(() => {
    const downPayment = Math.round((price * downPct) / 100)
    const principal = price - downPayment
    const perMonth = monthlyPayment(principal, rate, months)
    const totalPaid = perMonth * months
    return {
      down: downPayment,
      financed: principal,
      monthly: perMonth,
      total: totalPaid,
      interest: Math.max(totalPaid - principal, 0),
    }
  }, [price, downPct, rate, months])

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-brand-700/40 bg-brand-600 p-5 text-white">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15 ring-1 ring-white/20">
              <Calculator className="h-4 w-4 text-white" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">{title}</p>
          </div>
          <span className="rounded-full border border-white/30 px-2.5 py-1 text-xs font-semibold text-white">
            ETB
          </span>
        </div>

        <div className="mt-4 flex items-end gap-1.5">
          <p className="font-display text-4xl font-bold tracking-tight">
            {formatETB(Math.round(monthly))}
          </p>
          <span className="pb-1 text-sm text-white">/ month</span>
        </div>
        <p className="mt-1 text-xs text-white">
          On {formatETB(Math.round(financed))} financed over {months} months
        </p>
      </div>

      <div className="space-y-5 p-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="calc-down" className="font-semibold text-ink-700">
              Down payment
            </label>
            <span className="font-semibold text-ink-900">
              {downPct}% · {formatETB(down)}
            </span>
          </div>
          <input
            id="calc-down"
            type="range"
            min="10"
            max="60"
            step="5"
            value={downPct}
            onChange={(event) => setDownPct(Number(event.target.value))}
            className="mt-2 w-full"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="calc-months" className="font-semibold text-ink-700">
                Term
              </label>
              <span className="font-semibold text-ink-900">{months} mo</span>
            </div>
            <input
              id="calc-months"
              type="range"
              min="12"
              max="60"
              step="6"
              value={months}
              onChange={(event) => setMonths(Number(event.target.value))}
              className="mt-2 w-full"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="calc-rate" className="font-semibold text-ink-700">
                Interest
              </label>
              <span className="font-semibold text-ink-900">{rate}%</span>
            </div>
            <input
              id="calc-rate"
              type="range"
              min="0"
              max="15"
              step="0.5"
              value={rate}
              onChange={(event) => setRate(Number(event.target.value))}
              className="mt-2 w-full"
            />
          </div>
        </div>

        <dl className="space-y-2 rounded-xl bg-ink-50/70 p-3 text-xs">
          <div className="flex items-center justify-between">
            <dt className="text-ink-500">Property price</dt>
            <dd className="font-semibold text-ink-900">{formatETB(price)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-ink-500">Down payment</dt>
            <dd className="font-semibold text-ink-900">{formatETB(down)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-ink-500">Amount financed</dt>
            <dd className="font-semibold text-ink-900">{formatETB(financed)}</dd>
          </div>
          <div className="flex items-center justify-between border-t border-ink-100 pt-2">
            <dt className="text-ink-500">Total interest</dt>
            <dd className="font-semibold text-ink-900">{formatETB(Math.round(interest))}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-ink-500">Total paid</dt>
            <dd className="font-semibold text-ink-900">{formatETB(Math.round(total))}</dd>
          </div>
        </dl>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {note ||
            'Illustrative only. Final installment terms, bank approval and fees are confirmed with the developer and lender. Betach does not lend money.'}
        </p>
      </div>
    </div>
  )
}
