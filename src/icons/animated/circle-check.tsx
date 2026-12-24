import { type SVGProps, useId } from 'react'

export interface CircleCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: ink closes in from the ring until it is one solid badge, taking the long stroke of the tick with it; the
// tick is flicked out again in white in one stroke and held, and the badge opens up again from the middle.
const css = `
.la-circle-check .la-circle-check__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-check .la-circle-check__fx-ink { opacity: 0; }
.la-circle-check .la-circle-check__fx-flick { opacity: 0; }
.la-circle-check:hover .la-circle-check__hole, .la-circle-check.la-on .la-circle-check__hole { animation: la-circle-check-hole 1.05s both; }
.la-circle-check:hover .la-circle-check__fx-ink, .la-circle-check.la-on .la-circle-check__fx-ink { animation: la-circle-check-ink 1.05s both; }
.la-circle-check:hover .la-circle-check__fx-flick, .la-circle-check.la-on .la-circle-check__fx-flick { animation: la-circle-check-flick 1.05s both; }
@keyframes la-circle-check-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-circle-check-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-circle-check-flick {
  0%, 20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-check .la-circle-check__hole, .la-circle-check .la-circle-check__fx-ink, .la-circle-check .la-circle-check__fx-flick { animation: none !important; } }
`

export function CircleCheckIcon({ size = 24, animate, className, ...props }: CircleCheckIconProps) {
  const id = `la-circle-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-circle-check__fx-flick" pathLength={1} d="m16 9-5.5 5.5L8 12" />
          </g>
          <circle className="la-circle-check__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-check__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-check__hole" cx="12" cy="12" r="9.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m16 9-5.5 5.5L8 12" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-check__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleCheckIcon
