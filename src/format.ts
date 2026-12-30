type CurrencyOptions = {
  /** Always show + or -, e.g. for money in and money out. */
  signed?: boolean
}

/** 5756 → "$5,756", 12.5 → "$12.50", 2500 signed → "+$2,500" */
export function formatCurrency(
  amount: number,
  { signed = false }: CurrencyOptions = {},
) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    signDisplay: signed ? 'exceptZero' : 'auto',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

const longDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC', // ISO dates parse as UTC midnight; local time could show the day before
})

/** "2021-01-28" → "28 January 2021" */
export function formatDate(isoDate: string) {
  return longDate.format(new Date(isoDate))
}

const shortDateTime = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
  timeZone: 'UTC',
})

/** "2021-01-28T00:30Z" → "28 Jan, 12.30 AM" */
export function formatDateTime(isoDateTime: string) {
  const parts = shortDateTime.formatToParts(new Date(isoDateTime))
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value
  return `${get('day')} ${get('month')}, ${get('hour')}.${get('minute')} ${get('dayPeriod')}`
}

/** "12548796" → "#" followed by the number */
export function formatTransactionId(transactionId: string) {
  return `#${transactionId}`
}
