import { useId, type SVGProps } from 'react'

export interface SquaresExcludeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Excluded: both squares ink in, one after the other, into one solid shape; then the part they share is knocked out, a
// square hole opening from its middle, and only what is not shared stays solid, holds and is wiped back to outline.
// The ink rects and the masks are helpers; the ink grows from each square's outer corner and is wiped off diagonally.
const css = `
.la-squares-exclude .la-squares-exclude__fx-ink-a { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-squares-exclude .la-squares-exclude__fx-ink-b { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-squares-exclude .la-squares-exclude__fx-hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-squares-exclude:hover .la-squares-exclude__fx-ink-a, .la-squares-exclude.la-on .la-squares-exclude__fx-ink-a { animation: la-squares-exclude-ink-a 1.2s both; }
.la-squares-exclude:hover .la-squares-exclude__fx-ink-b, .la-squares-exclude.la-on .la-squares-exclude__fx-ink-b { animation: la-squares-exclude-ink-b 1.2s both; }
.la-squares-exclude:hover .la-squares-exclude__fx-hole, .la-squares-exclude.la-on .la-squares-exclude__fx-hole { animation: la-squares-exclude-knock-out 1.2s both; }
.la-squares-exclude:hover .la-squares-exclude__wipe, .la-squares-exclude.la-on .la-squares-exclude__wipe { animation: la-squares-exclude-wipe 1.2s both; }
@keyframes la-squares-exclude-ink-a {
  0% { opacity: 0; transform: translate(2px, 2px) scale(0); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translate(2px, 2px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  17%, 95% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translate(2px, 2px) scale(0); }
}
@keyframes la-squares-exclude-ink-b {
  0% { opacity: 0; transform: translate(22px, 22px) scale(0); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(22px, 22px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 95% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translate(22px, 22px) scale(0); }
}
@keyframes la-squares-exclude-knock-out {
  0%, 36% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52%, 96% { transform: none; animation-timing-function: steps(1, end); }
  97%, 100% { transform: scale(0); }
}
@keyframes la-squares-exclude-wipe {
  0%, 66% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88%, 97% { transform: translate(24px, 24px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-squares-exclude .la-squares-exclude__fx-ink-a, .la-squares-exclude .la-squares-exclude__fx-ink-b, .la-squares-exclude .la-squares-exclude__fx-hole, .la-squares-exclude .la-squares-exclude__wipe { animation: none !important; } }
`

export function SquaresExcludeIcon({ size = 24, animate, className, ...props }: SquaresExcludeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-squares-exclude-hole-${uid}`
  const wipeId = `la-squares-exclude-wipe-${uid}`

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
      className={`la-squares-exclude${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={holeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-squares-exclude__fx-hole" x="8" y="8" width="8" height="8" fill="black" stroke="none" />
        </mask>
        <mask id={wipeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-squares-exclude__wipe" d="M-30 30 30-30 90 30 30 90z" fill="white" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${wipeId})`}>
        <g mask={`url(#${holeId})`}>
          <rect className="la-squares-exclude__fx-ink-a" x="2" y="2" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
          <rect className="la-squares-exclude__fx-ink-b" x="8" y="8" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M16 12v2a2 2 0 0 1-2 2H9a1 1 0 0 0-1 1v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2" />
      <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1h-5a2 2 0 0 0-2 2v2" />
    </svg>
  )
}

export default SquaresExcludeIcon
