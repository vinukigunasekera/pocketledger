import { Link, NavLink } from 'react-router'
import type { NavItem } from '../navigation.ts'
import logo from '../assets/topbar/logo.png'
import IconMask from './IconMask.tsx'

type SidebarProps = {
  items: NavItem[]
  onNavigate?: () => void
}

const focusRing =
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary'

export default function Sidebar({ items, onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full flex-col overflow-y-auto border-r border-outline bg-white font-sans">
      <Link
        to="/"
        onClick={onNavigate}
        className={`flex h-header shrink-0 items-center gap-[9px] pl-9.5 ${focusRing}`}
      >
        <img src={logo} alt="" className="size-9" />
        <span className="text-heading font-extrabold text-ink">
          PocketLedger
        </span>
      </Link>
      <nav aria-label="Main" className="mt-3.5">
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                onClick={onNavigate}
                className={({ isActive }) =>
                  [
                    'relative flex h-15 items-center gap-[26px] pl-11 text-nav font-medium whitespace-nowrap',
                    focusRing,
                    isActive
                      ? 'text-primary before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:rounded-r-indicator before:bg-primary'
                      : 'text-nav-idle hover:text-ink',
                  ].join(' ')
                }
              >
                <IconMask pieces={item.icon} />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
