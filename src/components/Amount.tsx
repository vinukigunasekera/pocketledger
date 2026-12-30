import { formatCurrency } from '../format.ts'

type AmountProps = {
  /** Positive = money in, negative = money out */
  value: number
}

/** A signed amount: green for money in, red for money out. The sign keeps it clear without colour. */
export default function Amount({ value }: AmountProps) {
  return (
    <span
      className={`block text-item font-medium whitespace-nowrap ${
        value < 0 ? 'text-danger' : 'text-success'
      }`}
    >
      {formatCurrency(value, { signed: true })}
    </span>
  )
}
