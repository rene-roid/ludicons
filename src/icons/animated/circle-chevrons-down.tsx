import { useId, type SVGProps } from 'react'

export interface CircleChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! A road sign lights up: ink floods the ring down until it is solid, and in it the two chevrons flash on in
// big white lamps, first the back one, then the front one, twice over; then the light runs out the same way and the
// black pair is left as before. The chevrons are cut out of the ink wherever they overlap, so they are always white on
// black or black on white.
const css = `
.la-circle-chevrons-down .la-circle-chevrons-down__fx-ink, .la-circle-chevrons-down .la-circle-chevrons-down__fx-lit { opacity: 0; }
.la-circle-chevrons-down .la-circle-chevrons-down__pair { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__pair, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__pair { animation: la-circle-chevrons-down-pair 1.12s both; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__lamp-1, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__lamp-1 { animation: la-circle-chevrons-down-lamp-1 1.12s both; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__lamp-2, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__lamp-2 { animation: la-circle-chevrons-down-lamp-2 1.12s both; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__fx-ink, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__fx-ink { animation: la-circle-chevrons-down-ink 1.12s both; }
@keyframes la-circle-chevrons-down-pair {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20.54% { transform: scale(1.3); animation-timing-function: steps(1, end); }
  75.89% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.36%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-down-lamp-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.54% { opacity: 0.28; animation-timing-function: steps(1, end); }
  25.89% { opacity: 1; animation-timing-function: steps(1, end); }
  45.54% { opacity: 0.28; animation-timing-function: steps(1, end); }
  50.89% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-chevrons-down-lamp-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.54% { opacity: 0.28; animation-timing-function: steps(1, end); }
  34.82% { opacity: 1; animation-timing-function: steps(1, end); }
  45.54% { opacity: 0.28; animation-timing-function: steps(1, end); }
  59.82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-chevrons-down-ink {
  0% { transform: translate(0px, -24px); opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { transform: translate(0px, -24px); opacity: 1; animation-timing-function: linear; }
  1.79% { transform: translate(0px, -22px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.64%, 80.36% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.43% { transform: translate(0px, 22px); opacity: 1; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevrons-down .la-circle-chevrons-down__pair, .la-circle-chevrons-down .la-circle-chevrons-down__lamp-1, .la-circle-chevrons-down .la-circle-chevrons-down__lamp-2, .la-circle-chevrons-down .la-circle-chevrons-down__fx-ink { animation: none !important; } }
`

export function CircleChevronsDownIcon({ size = 24, animate, className, ...props }: CircleChevronsDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-circle-chevrons-down-outside-${uid}`
  const cutoutId = `la-circle-chevrons-down-cutout-${uid}`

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
      className={`la-circle-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <rect className="la-circle-chevrons-down__fx-ink" x="0" y="0" width="24" height="24" fill="#000" stroke="none" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <g className="la-circle-chevrons-down__pair" stroke="#000">
            <path className="la-circle-chevrons-down__lamp-1" d="m9 8 3 3 3-3" />
            <path className="la-circle-chevrons-down__lamp-2" d="m9 14 3 3 3-3" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${outsideId})`}>
        <g className="la-circle-chevrons-down__pair">
          <path className="la-circle-chevrons-down__lamp-1" d="m9 8 3 3 3-3" />
          <path className="la-circle-chevrons-down__lamp-2" d="m9 14 3 3 3-3" />
        </g>
      </g>
      <g mask={`url(#${cutoutId})`}>
        <rect className="la-circle-chevrons-down__fx-ink la-circle-chevrons-down__fx-lit" x="0" y="0" width="24" height="24" fill="currentColor" stroke="none" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleChevronsDownIcon
