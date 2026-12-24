import { type SVGProps, useId } from 'react'

export interface CircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: ink closes in from the ring until the circle is one solid disc, stays lit for a beat, and opens up again
// from the middle (as circle-off, which is cut off while it is lit).
const css = `
.la-circle .la-circle__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle .la-circle__fx-ink { opacity: 0; }
.la-circle:hover .la-circle__hole, .la-circle.la-on .la-circle__hole { animation: la-circle-hole 0.9s both; }
.la-circle:hover .la-circle__fx-ink, .la-circle.la-on .la-circle__fx-ink { animation: la-circle-ink 0.9s both; }
@keyframes la-circle-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  24%, 48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-circle-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle .la-circle__hole, .la-circle .la-circle__fx-ink { animation: none !important; } }
`

export function CircleIcon({ size = 24, animate, className, ...props }: CircleIconProps) {
  const id = `la-circle-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleIcon
