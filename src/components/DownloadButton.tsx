import { focusRing } from './focusRing.ts'

type DownloadButtonProps = {
  /** What the receipt is for, so screen readers can tell the buttons apart. */
  description: string
}

/** Disabled until receipts exist, but still focusable so everyone can find out why. */
export default function DownloadButton({ description }: DownloadButtonProps) {
  return (
    <button
      type="button"
      aria-disabled="true"
      aria-label={`Download receipt for ${description} (not available yet)`}
      title="Not available yet"
      className={`h-[35px] w-[100px] shrink-0 rounded-full border cursor-not-allowed border-navy text-body text-navy ${focusRing}`}
    >
      Download
    </button>
  )
}
