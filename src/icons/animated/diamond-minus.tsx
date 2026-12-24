import { type SVGProps, useId } from 'react'

export interface DiamondMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One taken away: ink closes in from the outline while the bar draws in to its middle; the bar shoots out long and white across
// the solid diamond, and it opens up again from the middle as the bar settles back to its length (same as circle-minus).
const css = `
.la-diamond-minus .la-diamond-minus__hole, .la-diamond-minus .la-diamond-minus__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-minus .la-diamond-minus__fx-ink { opacity: 0; }
.la-diamond-minus:hover .la-diamond-minus__hole, .la-diamond-minus.la-on .la-diamond-minus__hole { animation: la-diamond-minus-hole 1.05s both; }
.la-diamond-minus:hover .la-diamond-minus__fx-ink, .la-diamond-minus.la-on .la-diamond-minus__fx-ink { animation: la-diamond-minus-ink 1.05s both; }
.la-diamond-minus:hover .la-diamond-minus__bar, .la-diamond-minus.la-on .la-diamond-minus__bar { animation: la-diamond-minus-bar 1.05s both; }
@keyframes la-diamond-minus-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-diamond-minus-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-diamond-minus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 23.81% { transform: scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 70% { transform: scaleX(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-minus .la-diamond-minus__hole, .la-diamond-minus .la-diamond-minus__fx-ink, .la-diamond-minus .la-diamond-minus__bar { animation: none !important; } }
`

export function DiamondMinusIcon({ size = 24, animate, className, ...props }: DiamondMinusIconProps) {
  const id = `la-diamond-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-diamond-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-diamond-minus__bar" stroke="#000" d="M8 12h8" />
          <path className="la-diamond-minus__hole" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-diamond-minus__fx-ink" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
          <path className="la-diamond-minus__hole" fill="#fff" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </mask>
      </defs>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-diamond-minus__bar" d="M8 12h8" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-diamond-minus__fx-ink" fill="currentColor" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      </g>
    </svg>
  )
}

export default DiamondMinusIcon
