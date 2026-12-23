import { useId, type SVGProps } from 'react'

export interface SquaresUniteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// United: the two squares hidden in the outline ink in, one after the other, and lie overlapped with an edge between
// them; then the edge closes up and they fuse into one solid shape, which holds and is wiped back to its outline.
// The ink rects and the masks are helpers; the ink grows from each square's outer corner and is wiped off diagonally.
const css = `
.la-squares-unite .la-squares-unite__fx-ink-a { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-squares-unite .la-squares-unite__fx-ink-b { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-squares-unite .la-squares-unite__seam { stroke-width: 3px; }
.la-squares-unite:hover .la-squares-unite__fx-ink-a, .la-squares-unite.la-on .la-squares-unite__fx-ink-a { animation: la-squares-unite-ink-a 1.2s both; }
.la-squares-unite:hover .la-squares-unite__fx-ink-b, .la-squares-unite.la-on .la-squares-unite__fx-ink-b { animation: la-squares-unite-ink-b 1.2s both; }
.la-squares-unite:hover .la-squares-unite__seam, .la-squares-unite.la-on .la-squares-unite__seam { animation: la-squares-unite-fuse 1.2s both; }
.la-squares-unite:hover .la-squares-unite__wipe, .la-squares-unite.la-on .la-squares-unite__wipe { animation: la-squares-unite-wipe 1.2s both; }
@keyframes la-squares-unite-ink-a {
  0% { opacity: 0; transform: translate(2px, 2px) scale(0); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translate(2px, 2px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  17%, 95% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translate(2px, 2px) scale(0); }
}
@keyframes la-squares-unite-ink-b {
  0% { opacity: 0; transform: translate(22px, 22px) scale(0); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(22px, 22px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 95% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translate(22px, 22px) scale(0); }
}
@keyframes la-squares-unite-fuse {
  0%, 36% { stroke-width: 3px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52%, 96% { stroke-width: 0px; animation-timing-function: steps(1, end); }
  97%, 100% { stroke-width: 3px; }
}
@keyframes la-squares-unite-wipe {
  0%, 66% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88%, 97% { transform: translate(24px, 24px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-squares-unite .la-squares-unite__fx-ink-a, .la-squares-unite .la-squares-unite__fx-ink-b, .la-squares-unite .la-squares-unite__seam, .la-squares-unite .la-squares-unite__wipe { animation: none !important; } }
`

export function SquaresUniteIcon({ size = 24, animate, className, ...props }: SquaresUniteIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const seamId = `la-squares-unite-seam-${uid}`
  const wipeId = `la-squares-unite-wipe-${uid}`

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
      className={`la-squares-unite${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={seamId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-squares-unite__seam" d="M8 17v-7a2 2 0 0 1 2-2h7" stroke="black" strokeLinecap="butt" />
        </mask>
        <mask id={wipeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-squares-unite__wipe" d="M-30 30 30-30 90 30 30 90z" fill="white" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${wipeId})`}>
        <g mask={`url(#${seamId})`}>
          <rect className="la-squares-unite__fx-ink-a" x="2" y="2" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
          <rect className="la-squares-unite__fx-ink-b" x="8" y="8" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 0 1 1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-3a1 1 0 0 0-1-1z" />
    </svg>
  )
}

export default SquaresUniteIcon
