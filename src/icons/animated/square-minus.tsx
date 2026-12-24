import { type SVGProps, useId } from 'react'

export interface SquareMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One taken away: ink closes in from the frame while the bar draws in to its middle; the bar shoots out long and
// white across the solid button, and the button opens up again from the middle as the bar settles back to its length.
const css = `
.la-square-minus .la-square-minus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-minus .la-square-minus__fx-ink { opacity: 0; }
.la-square-minus .la-square-minus__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-minus:hover .la-square-minus__hole, .la-square-minus.la-on .la-square-minus__hole { animation: la-square-minus-hole 1.05s both; }
.la-square-minus:hover .la-square-minus__fx-ink, .la-square-minus.la-on .la-square-minus__fx-ink { animation: la-square-minus-ink 1.05s both; }
.la-square-minus:hover .la-square-minus__bar, .la-square-minus.la-on .la-square-minus__bar { animation: la-square-minus-bar 1.05s both; }
@keyframes la-square-minus-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-square-minus-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-square-minus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 23.81% { transform: scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 70% { transform: scaleX(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-minus .la-square-minus__hole, .la-square-minus .la-square-minus__fx-ink, .la-square-minus .la-square-minus__bar { animation: none !important; } }
`

export function SquareMinusIcon({ size = 24, animate, className, ...props }: SquareMinusIconProps) {
  const id = `la-square-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-square-minus__bar" d="M8 12h8" />
          </g>
          <rect className="la-square-minus__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-square-minus__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#000" stroke="none" />
          <rect className="la-square-minus__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-square-minus__bar" d="M8 12h8" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-minus__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareMinusIcon
