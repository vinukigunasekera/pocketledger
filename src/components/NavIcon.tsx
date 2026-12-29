import type { CSSProperties } from 'react'

/** One SVG layer of an icon, placed with a CSS `inset` (Figma gives several icons as pieces). */
export type IconPiece = {
  src: string
  inset?: string
}

type NavIconProps = {
  pieces: IconPiece[]
}

/**
 * Draws the Figma icon files as CSS masks filled with `currentColor`, so the icon takes the
 * colour of its link (idle grey or active blue) without editing the downloaded SVGs.
 */
export default function NavIcon({ pieces }: NavIconProps) {
  return (
    <span aria-hidden="true" className="relative block size-[25px] shrink-0">
      {pieces.map(({ src, inset = '0' }) => {
        const style: CSSProperties = {
          inset,
          maskImage: `url("${src}")`,
          maskSize: '100% 100%',
          maskRepeat: 'no-repeat',
        }
        return <span key={src} className="absolute bg-current" style={style} />
      })}
    </span>
  )
}
