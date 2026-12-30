import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Outlet, useMatches } from 'react-router'
import { Sidebar, TopBar } from './components/index.ts'
import { navItems } from './navigation.ts'

const desktopQuery = '(min-width: 48rem)' // Tailwind `md` (768px)

function subscribe(onChange: () => void) {
  const media = window.matchMedia(desktopQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktopQuery).matches,
  )
}

function usePageTitle() {
  const matches = useMatches()
  for (let i = matches.length - 1; i >= 0; i--) {
    const handle = matches[i].handle as { title?: string } | undefined
    if (handle?.title) return handle.title
  }
  return 'PocketLedger'
}

export default function App() {
  const title = usePageTitle()
  const isDesktop = useIsDesktop()
  const [menuOpen, setMenuOpen] = useState(false)
  const drawerOpen = menuOpen && !isDesktop
  // Forget the open menu at desktop width, so it doesn't reopen when the window narrows again.
  if (isDesktop && menuOpen) setMenuOpen(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  // Move focus into the drawer when it opens, and back to the menu button when it closes.
  useEffect(() => {
    if (drawerOpen) {
      drawerRef.current?.querySelector('a')?.focus()
    } else if (wasOpen.current) {
      menuButtonRef.current?.focus()
    }
    wasOpen.current = drawerOpen
  }, [drawerOpen])

  useEffect(() => {
    if (!drawerOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen bg-surface font-sans text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-body focus:outline-2 focus:outline-primary"
      >
        Skip to content
      </a>

      {drawerOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-20 bg-ink/40"
          onClick={closeMenu}
        />
      )}
      <div
        id="sidebar"
        ref={drawerRef}
        inert={!isDesktop && !menuOpen}
        className={`fixed inset-y-0 left-0 z-30 w-sidebar transition-transform motion-reduce:transition-none md:translate-x-0 ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar items={navItems} onNavigate={closeMenu} />
      </div>

      <div className="md:pl-sidebar">
        <TopBar
          title={title}
          menuOpen={drawerOpen}
          onMenuClick={() => setMenuOpen(true)}
          menuButtonRef={menuButtonRef}
        />
        <main
          id="main"
          tabIndex={-1}
          inert={drawerOpen}
          className="px-4 py-6 outline-none md:px-10 md:pt-[25px] md:pb-8"
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
