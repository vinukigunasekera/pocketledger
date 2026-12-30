import type { Ref } from 'react'
import { Link } from 'react-router'
import avatar from '../assets/topbar/avatar.jpg'
import notificationButton from '../assets/topbar/notification-button.svg'
import search from '../assets/topbar/search.svg'
import settingsButton from '../assets/topbar/settings-button.svg'
import { focusRing } from './focusRing.ts'

type TopBarProps = {
  title: string
  menuOpen: boolean
  onMenuClick: () => void
  menuButtonRef?: Ref<HTMLButtonElement>
}

export default function TopBar({
  title,
  menuOpen,
  onMenuClick,
  menuButtonRef,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-header items-center gap-4 border-b border-outline bg-white px-4 font-sans md:px-10">
      <button
        ref={menuButtonRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="sidebar"
        onClick={onMenuClick}
        className={`-ml-2 shrink-0 rounded-full p-2 text-ink md:hidden ${focusRing}`}
      >
        {/* No menu icon in the Figma frame: drawn here, see docs/design/topbar.md */}
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <h1 className="min-w-0 truncate lg:shrink-0 text-heading font-semibold text-ink md:text-title">
        {title}
      </h1>

      {/* From 1024px the search box gives up width before the title is cut off */}
      <div className="ml-auto flex shrink-0 items-center lg:min-w-0 lg:shrink">
        <label className="hidden h-[50px] w-[255px] items-center gap-[15px] rounded-full bg-surface pr-5 pl-[25px] focus-within:outline-2 focus-within:outline-primary lg:flex">
          <span className="sr-only">Search</span>
          <span
            aria-hidden="true"
            className="flex size-5 items-center justify-center"
          >
            <img src={search} alt="" />
          </span>
          <input
            type="search"
            placeholder="Search for something"
            className="min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-placeholder"
          />
        </label>
        <Link
          to="/settings"
          aria-label="Settings"
          className={`ml-[30px] hidden shrink-0 rounded-full sm:block ${focusRing}`}
        >
          <img src={settingsButton} alt="" className="block" />
        </Link>
        <button
          type="button"
          aria-label="Notifications"
          className={`ml-[30px] hidden shrink-0 rounded-full sm:block ${focusRing}`}
        >
          <img src={notificationButton} alt="" className="block" />
        </button>
        <span className="relative ml-4 block size-15 shrink-0 overflow-hidden rounded-full sm:ml-[35px]">
          <img
            src={avatar}
            alt="Your profile"
            className="absolute top-0 -left-[58.154px] h-auto w-[138.462px] max-w-none"
          />
        </span>
      </div>
    </header>
  )
}
