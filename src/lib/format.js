export const cn = (...classes) => classes.filter(Boolean).join(' ')

export function compactNumber(value) {
  if (!Number.isFinite(value)) return '0'
  if (value >= 1_000_000_000) {
    return `${trimZero(value / 1_000_000_000)}B`
  }
  if (value >= 1_000_000) {
    return `${trimZero(value / 1_000_000)}M`
  }
  if (value >= 1_000) {
    return `${trimZero(value / 1_000)}K`
  }
  return `${value}`
}

const trimZero = (value) => {
  const rounded = value >= 100 ? Math.round(value) : Math.round(value * 10) / 10
  return `${rounded}`
}

export function formatETB(value, { compact = true } = {}) {
  if (compact) return `ETB ${compactNumber(value)}`
  return `ETB ${new Intl.NumberFormat('en-US').format(value)}`
}

export function formatPrice(property) {
  return property.status === 'For Rent'
    ? `${formatETB(property.price)} / mo`
    : formatETB(property.price)
}

export function formatPriceShort(property) {
  return property.status === 'For Rent'
    ? `${compactNumber(property.price)}/mo`
    : compactNumber(property.price)
}

export function formatArea(area) {
  return `${area} m²`
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value)
}

export function monthlyPayment(principal, annualRatePct, months) {
  if (!principal || principal <= 0) return 0
  if (!months || months <= 0) return principal
  const r = annualRatePct / 100 / 12
  if (r === 0) return principal / months
  const factor = Math.pow(1 + r, months)
  return (principal * r * factor) / (factor - 1)
}

export function paymentHeadline(property) {
  if (property.status === 'For Rent') {
    return `${property.payment.advanceMonths || 3} months’ advance`
  }
  if (property.payment.installmentMonths > 0) {
    return `Illustrative: ${property.payment.downPaymentPct}% down • ${property.payment.installmentMonths} months`
  }
  return `Illustrative: ${property.payment.downPaymentPct}% down`
}

export function scoreLabel(score) {
  if (score >= 85) return 'Excellent'
  if (score >= 70) return 'Good'
  if (score >= 55) return 'Fair'
  return 'Limited'
}

export function scoreTone(score) {
  if (score >= 85) return 'bg-brand-500'
  if (score >= 70) return 'bg-brand-400'
  if (score >= 55) return 'bg-gold-500'
  return 'bg-red-400'
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export const neighborhoodsForSelect = [
  'Any location',
  'Bole',
  'Old Airport',
  'CMC',
  'Ayat',
  'Summit',
  'Sarbet',
  'Gerji',
  'Lebu',
]
