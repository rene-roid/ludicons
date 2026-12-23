import { useId, type SVGProps } from 'react'

export interface SquaresSubtractIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Subtracted: the solid square inks in whole, corner and all; then the corner the dashed square covers is cut out of it
// and carried off through the dashed square, dwindling as it goes, and the notched piece that is left holds its ink and
// is wiped back to its outline.
// The ink rects and the masks are helpers; the ink grows from each square's outer corner and is wiped off diagonally.
const css = `
.la-squares-subtract .la-squares-subtract__fx-ink-a { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-squares-subtract .la-squares-subtract__fx-notch { opacity: 0; }
.la-squares-subtract .la-squares-subtract__fx-chip { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-squares-subtract:hover .la-squares-subtract__fx-ink-a, .la-squares-subtract.la-on .la-squares-subtract__fx-ink-a { animation: la-squares-subtract-ink-a 1.2s both; }
.la-squares-subtract:hover .la-squares-subtract__fx-notch, .la-squares-subtract.la-on .la-squares-subtract__fx-notch { animation: la-squares-subtract-notch 1.2s both; }
.la-squares-subtract:hover .la-squares-subtract__fx-chip, .la-squares-subtract.la-on .la-squares-subtract__fx-chip { animation: la-squares-subtract-chip 1.2s both; }
.la-squares-subtract:hover .la-squares-subtract__wipe, .la-squares-subtract.la-on .la-squares-subtract__wipe { animation: la-squares-subtract-wipe 1.2s both; }
@keyframes la-squares-subtract-ink-a {
  0% { opacity: 0; transform: translate(2px, 2px) scale(0); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translate(2px, 2px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  17%, 95% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translate(2px, 2px) scale(0); }
}
@keyframes la-squares-subtract-notch {
  0%, 31% { opacity: 0; animation-timing-function: steps(1, start); }
  32%, 96% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-squares-subtract-chip {
  0%, 31% { opacity: 0; transform: none; animation-timing-function: steps(1, start); }
  32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  50% { opacity: 1; transform: translate(4.5px, 4.5px) scale(.8); animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  62% { opacity: 1; transform: translate(8px, 8px) scale(0); animation-timing-function: steps(1, end); }
  63%, 100% { opacity: 0; transform: none; }
}
@keyframes la-squares-subtract-wipe {
  0%, 66% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88%, 97% { transform: translate(24px, 24px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-squares-subtract .la-squares-subtract__fx-ink-a, .la-squares-subtract .la-squares-subtract__fx-notch, .la-squares-subtract .la-squares-subtract__fx-chip, .la-squares-subtract .la-squares-subtract__wipe { animation: none !important; } }
`

export function SquaresSubtractIcon({ size = 24, animate, className, ...props }: SquaresSubtractIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const notchId = `la-squares-subtract-notch-${uid}`
  const wipeId = `la-squares-subtract-wipe-${uid}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-squares-subtract${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={notchId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-squares-subtract__fx-notch" x="8" y="8" width="9" height="9" fill="black" stroke="none" />
        </mask>
        <mask id={wipeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-squares-subtract__wipe" d="M-30 30 30-30 90 30 30 90z" fill="white" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${wipeId})`}>
        <g mask={`url(#${notchId})`}>
          <rect className="la-squares-subtract__fx-ink-a" x="2" y="2" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
        </g>
      </g>
      <rect className="la-squares-subtract__fx-chip" x="8" y="8" width="8" height="8" rx="1" fill="currentColor" stroke="none" />
      <path d="M10 22a2 2 0 0 1-2-2" />
      <path d="M16 22h-2" />
      <path d="M16 4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-5a2 2 0 0 1 2-2h5a1 1 0 0 0 1-1z" />
      <path d="M20 8a2 2 0 0 1 2 2" />
      <path d="M22 14v2" />
      <path d="M22 20a2 2 0 0 1-2 2" />
    </svg>
  )
}

export default SquaresSubtractIcon
