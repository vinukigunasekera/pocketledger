import type { CreditCardData, CreditCardVariant } from '../data/overview.ts'
import { formatCurrency } from '../format.ts'
import CardChip from './CardChip.tsx'
import CardNetworkLogo from './CardNetworkLogo.tsx'

type CreditCardProps = {
  card: Omit<CreditCardData, 'id' | 'variant'>
  variant: CreditCardVariant
}

type VariantStyles = {
  card: string
  label: string
  footer: string
  chip: string
  logo: string
}

const variants: Record<CreditCardVariant, VariantStyles> = {
  dark: {
    card: 'bg-linear-[115deg] from-card-from to-card-to text-white',
    label: 'text-white/70',
    footer: 'bg-linear-to-b from-white/15 to-white/0',
    chip: 'text-white',
    logo: 'text-white',
  },
  light: {
    card: 'bg-white text-ink inset-ring inset-ring-divider',
    label: 'text-muted',
    footer: 'border-t border-divider',
    chip: 'text-ink',
    logo: 'text-muted',
  },
}

export default function CreditCard({ card, variant }: CreditCardProps) {
  const styles = variants[variant]
  const label = `text-caption ${styles.label}`

  return (
    <article
      aria-label={`Card ending in ${card.maskedNumber.slice(-4)}`}
      className={`flex h-[235px] flex-col overflow-hidden rounded-card font-card ${styles.card}`}
    >
      <div className="flex-1 px-card-x pt-card-y">
        <div className="flex h-[67px] items-start justify-between">
          <dl>
            <dt className={label}>Balance</dt>
            <dd className="text-amount font-bold">
              {formatCurrency(card.balance)}
            </dd>
          </dl>
          <span className={styles.chip}>
            <CardChip />
          </span>
        </div>
        <dl className="grid grid-cols-[157px_1fr]">
          <div className="min-w-0 pr-2">
            <dt className={`uppercase ${label}`}>Card holder</dt>
            <dd className="truncate text-body font-bold">{card.holder}</dd>
          </div>
          <div>
            <dt className={`uppercase ${label}`}>Valid thru</dt>
            <dd className="text-body font-bold">{card.validThru}</dd>
          </div>
        </dl>
      </div>
      <div
        className={`flex h-[70px] shrink-0 items-center justify-between gap-2 px-card-x ${styles.footer}`}
      >
        <p className="text-heading font-bold whitespace-nowrap">
          {card.maskedNumber}
        </p>
        <span className={styles.logo}>
          <CardNetworkLogo />
        </span>
      </div>
    </article>
  )
}
