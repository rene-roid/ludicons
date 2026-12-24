import { type SVGProps, useId } from 'react'

export interface CircleCheckBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick is drawn back into its corner while ink closes in from the ring; on the solid badge it is
// flicked out again in one stroke, white on the ink and black where it leaves the ring, and the badge opens up again
// from the middle.
const css = `
.la-circle-check-big .la-circle-check-big__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-check-big .la-circle-check-big__fx-ink { opacity: 0; }
.la-circle-check-big:hover .la-circle-check-big__hole, .la-circle-check-big.la-on .la-circle-check-big__hole { animation: la-circle-check-big-hole 1.05s both; }
.la-circle-check-big:hover .la-circle-check-big__fx-ink, .la-circle-check-big.la-on .la-circle-check-big__fx-ink { animation: la-circle-check-big-ink 1.05s both; }
.la-circle-check-big:hover .la-circle-check-big__tick, .la-circle-check-big.la-on .la-circle-check-big__tick { animation: la-circle-check-big-tick 1.05s both; }
@keyframes la-circle-check-big-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-circle-check-big-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-circle-check-big-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 24.76% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.68; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44.76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-check-big .la-circle-check-big__hole, .la-circle-check-big .la-circle-check-big__fx-ink, .la-circle-check-big .la-circle-check-big__tick { animation: none !important; } }
`

export function CircleCheckBigIcon({ size = 24, animate, className, ...props }: CircleCheckBigIconProps) {
  const id = `la-circle-check-big-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-check-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-circle-check-big__tick" pathLength={1} d="m9 11 3 3L22 4" />
          </g>
          <circle className="la-circle-check-big__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-check-big__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-check-big__hole" cx="12" cy="12" r="9.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-circle-check-big__tick" pathLength={1} d="m9 11 3 3L22 4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-check-big__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleCheckBigIcon
