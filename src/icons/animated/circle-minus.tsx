import { type SVGProps, useId } from 'react'

export interface CircleMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One taken away: ink closes in from the ring while the bar draws in to its middle; the bar shoots out long and white
// across the solid button, and the button opens up again from the middle as the bar settles back to its length.
const css = `
.la-circle-minus .la-circle-minus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-minus .la-circle-minus__fx-ink { opacity: 0; }
.la-circle-minus .la-circle-minus__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-minus:hover .la-circle-minus__hole, .la-circle-minus.la-on .la-circle-minus__hole { animation: la-circle-minus-hole 1.05s both; }
.la-circle-minus:hover .la-circle-minus__fx-ink, .la-circle-minus.la-on .la-circle-minus__fx-ink { animation: la-circle-minus-ink 1.05s both; }
.la-circle-minus:hover .la-circle-minus__bar, .la-circle-minus.la-on .la-circle-minus__bar { animation: la-circle-minus-bar 1.05s both; }
@keyframes la-circle-minus-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-circle-minus-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-circle-minus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 23.81% { transform: scaleX(.42); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 70% { transform: scaleX(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-minus .la-circle-minus__hole, .la-circle-minus .la-circle-minus__fx-ink, .la-circle-minus .la-circle-minus__bar { animation: none !important; } }
`

export function CircleMinusIcon({ size = 24, animate, className, ...props }: CircleMinusIconProps) {
  const id = `la-circle-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-circle-minus__bar" d="M8 12h8" />
          </g>
          <circle className="la-circle-minus__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-minus__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-minus__hole" cx="12" cy="12" r="9.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-circle-minus__bar" d="M8 12h8" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-minus__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleMinusIcon
