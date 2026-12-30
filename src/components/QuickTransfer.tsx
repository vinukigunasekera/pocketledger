import { useId } from 'react'
import nextButton from '../assets/overview/next-button.svg'
import send from '../assets/overview/send.svg'
import type { Recipient } from '../data/overview.ts'
import SectionHeader from './SectionHeader.tsx'

type QuickTransferProps = {
  title: string
  recipients: Recipient[]
  defaultAmount: number
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

/** Send and the next button are visual only until transfers exist. */
export default function QuickTransfer({
  title,
  recipients,
  defaultAmount,
}: QuickTransferProps) {
  const headingId = useId()
  const recipientGroup = useId()
  const amountId = useId()

  return (
    <section aria-labelledby={headingId}>
      <SectionHeader id={headingId} title={title} />
      <div className="flex min-h-[276px] flex-col justify-between gap-6 rounded-card bg-white py-[35px] font-sans text-item">
        <div className="flex items-start gap-[9px] pr-[25px] pl-1.5">
          <fieldset className="min-w-0 flex-1">
            <legend className="sr-only">Recipient</legend>
            <div className="grid grid-cols-3">
              {recipients.map(({ id, name, role, initials }, index) => (
                <label
                  key={id}
                  className="relative flex cursor-pointer flex-col items-center text-center"
                >
                  <input
                    type="radio"
                    name={recipientGroup}
                    value={id}
                    defaultChecked={index === 0}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="flex size-[70px] items-center justify-center rounded-full bg-primary/10 text-heading font-semibold text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
                  >
                    {initials}
                  </span>
                  <span className="mt-[15px] text-strong peer-checked:font-bold">
                    {name}
                  </span>
                  <span className="mt-[5px] text-body text-muted peer-checked:font-bold">
                    {role}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            aria-label="Next recipients"
            className={`relative mt-[41px] size-[50px] shrink-0 rounded-full ${focusRing}`}
          >
            {/* The SVG includes its own shadow, so it extends past the 50px circle */}
            <img
              src={nextButton}
              alt=""
              className="absolute -top-3 -left-3 max-w-none"
            />
          </button>
        </div>

        <div className="flex flex-col gap-3 px-[25px] sm:flex-row sm:items-center sm:justify-between">
          <label htmlFor={amountId} className="shrink-0 text-muted">
            Write Amount
          </label>
          <div className="relative h-[50px] w-full sm:w-[265px]">
            <input
              id={amountId}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              defaultValue={defaultAmount.toFixed(2)}
              className={`size-full rounded-full bg-field pr-[135px] pl-[30px] text-muted ${focusRing}`}
            />
            <button
              type="button"
              className={`absolute inset-y-0 right-0 flex w-[125px] items-center justify-between rounded-full bg-action px-6 font-medium text-white shadow-button ${focusRing}`}
            >
              Send
              <img src={send} alt="" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
