import type { KeyboardEvent } from 'react'
import { focusRing } from './focusRing.ts'

type Tab<Id extends string> = {
  id: Id
  label: string
}

type TabsProps<Id extends string> = {
  /** Accessible name of the row of tabs. */
  label: string
  tabs: Tab<Id>[]
  selected: Id
  onSelect: (id: Id) => void
  /** Id of the `tabpanel`. Each tab's own id is `<panelId>-<tab id>`. */
  panelId: string
}

/** Arrow keys, Home and End move between tabs and select them; Tab moves on to the panel. */
export default function Tabs<Id extends string>({
  label,
  tabs,
  selected,
  onSelect,
  panelId,
}: TabsProps<Id>) {
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    onSelect(tabs[target].id)
    const buttons = event.currentTarget.parentElement?.children
    ;(buttons?.[target] as HTMLElement | undefined)?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex justify-between border-b border-field font-sans sm:justify-start sm:gap-10"
    >
      {tabs.map(({ id, label }, index) => {
        const isSelected = id === selected
        return (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${panelId}-${id}`}
            aria-selected={isSelected}
            aria-controls={panelId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`border-b-3 px-1 pb-2 text-item font-medium sm:px-[11px] ${focusRing} ${
              isSelected
                ? 'border-action text-action forced-colors:border-system-highlight'
                : 'border-transparent text-muted hover:text-ink forced-colors:border-system-canvas'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
