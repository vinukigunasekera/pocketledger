import type { CSSProperties } from 'react'

/** One SVG layer of an icon, placed with a CSS `inset` (Figma gives several icons as pieces). */
export type IconPiece = {
  src: string
  inset?: string
}

type IconMaskProps = {
  pieces: IconPiece[]
  /** Size (and rotation) utilities; the default is the sidebar's 25px. */
  size?: string
}

/**
 * Draws the Figma icon files as CSS masks filled with `currentColor`, so the icon takes the
 * colour of the text around it (e.g. a link's idle grey or active blue) without editing the downloaded SVGs.
 */
export default function IconMask({
  pieces,
  size = 'size-[25px]',
}: IconMaskProps) {
  return (
    <span aria-hidden="true" className={`relative block shrink-0 ${size}`}>
      {pieces.map(({ src, inset = '0' }) => {
        const style: CSSProperties = {
          inset,
          maskImage: `url("${src}")`,
          maskSize: '100% 100%',
          maskRepeat: 'no-repeat',
        }
        return (
          <span
            key={src}
            className="absolute bg-current forced-colors:bg-system-text"
            style={style}
          />
        )
      })}
    </span>
  )
}
