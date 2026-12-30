import arrowDown from '../assets/transactions/arrow-down.svg'
import arrowUp from '../assets/transactions/arrow-up.svg'
import NavIcon from './NavIcon.tsx'

type DirectionIconProps = {
  /** Positive = money in (arrow down), negative = money out (arrow up) */
  amount: number
}

export default function DirectionIcon({ amount }: DirectionIconProps) {
  return (
    <span className="shrink-0 text-muted">
      <NavIcon
        pieces={[{ src: amount < 0 ? arrowUp : arrowDown }]}
        size="size-[30px]"
      />
    </span>
  )
}
