import arrowDown from '../assets/transactions/arrow-down.svg'
import arrowUp from '../assets/transactions/arrow-up.svg'
import IconMask from './IconMask.tsx'

type DirectionIconProps = {
  /** Positive = money in (arrow down), negative = money out (arrow up) */
  amount: number
}

export default function DirectionIcon({ amount }: DirectionIconProps) {
  return (
    <span className="shrink-0 text-muted">
      <IconMask
        pieces={[{ src: amount < 0 ? arrowUp : arrowDown }]}
        size="size-[30px]"
      />
    </span>
  )
}
