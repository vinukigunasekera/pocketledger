import type { IconPiece } from './components/IconMask.tsx'
import creditCard from './assets/sidebar/credit-card.svg'
import home from './assets/sidebar/home.svg'
import investment from './assets/sidebar/investment.svg'
import loan from './assets/sidebar/loan.svg'
import services1 from './assets/sidebar/services-1.svg'
import services2 from './assets/sidebar/services-2.svg'
import services3 from './assets/sidebar/services-3.svg'
import services4 from './assets/sidebar/services-4.svg'
import services5 from './assets/sidebar/services-5.svg'
import services6 from './assets/sidebar/services-6.svg'
import settings from './assets/sidebar/settings.svg'
import transfer from './assets/sidebar/transfer.svg'
import user from './assets/sidebar/user.svg'

export type NavItem = {
  label: string
  path: string
  icon: IconPiece[]
}

/**
 * Sidebar items (Figma "Sidebar Menu", node 134:630). The routes, the sidebar and the top-bar
 * title all read this list. Insets are the icon layers' positions from Figma.
 * Ticket names differ from the design: Dashboard → Overview, Setting → Settings; My Privileges is left out.
 */
export const navItems: NavItem[] = [
  { label: 'Overview', path: '/', icon: [{ src: home }] },
  { label: 'Transactions', path: '/transactions', icon: [{ src: transfer }] },
  { label: 'Accounts', path: '/accounts', icon: [{ src: user }] },
  { label: 'Investments', path: '/investments', icon: [{ src: investment }] },
  {
    label: 'Credit Cards',
    path: '/credit-cards',
    icon: [{ src: creditCard, inset: '14.78% 0' }],
  },
  { label: 'Loans', path: '/loans', icon: [{ src: loan, inset: '0 1.49%' }] },
  {
    label: 'Services',
    path: '/services',
    icon: [
      { src: services1, inset: '0 0 67.74% 67.74%' },
      { src: services2, inset: '64.5% 64.5% 0 0' },
      { src: services3, inset: '50.36% 50.36% 21.36% 21.36%' },
      { src: services4, inset: '23.11% 23.11% 35.5% 35.5%' },
      { src: services5, inset: '52.07% 0.05% 0.04% 56.22%' },
      { src: services6, inset: '0 52.07% 56.22% 0' },
    ],
  },
  { label: 'Settings', path: '/settings', icon: [{ src: settings }] },
]
