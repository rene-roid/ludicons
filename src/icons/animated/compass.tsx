import { type SVGProps, useId } from 'react'

export interface CompassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? The needle turns to look north-west, no; south-east, no; then it whirls right round and stops dead on
// its bearing: found it! The dial fills with ink from the hub, the needle shining white in it, and clears again.
const css = `
.la-compass .la-compass__needle { transform-box: view-box; transform-origin: 12px 12px; }
.la-compass .la-compass__fx-ink { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-compass .la-compass__fx-hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-compass:hover .la-compass__needle, .la-compass.la-on .la-compass__needle { animation: la-compass-search 1.4s both; }
.la-compass:hover .la-compass__fx-ink, .la-compass.la-on .la-compass__fx-ink { animation: la-compass-found 1.4s both; }
.la-compass:hover .la-compass__fx-hole, .la-compass.la-on .la-compass__fx-hole { animation: la-compass-clear 1.4s both; }
@keyframes la-compass-search {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.71% { transform: rotate(-90deg); animation-timing-function: linear; }
  20.71% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.71% { transform: rotate(-15deg); animation-timing-function: linear; }
  38.57% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  60.71% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  60.79%, 100% { transform: none; }
}
@keyframes la-compass-found {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  57.14% { transform: scale(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.86% { transform: none; animation-timing-function: steps(1, end); }
  95%, 100% { transform: scale(0); }
}
@keyframes la-compass-clear {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  80.71% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29% { transform: none; animation-timing-function: steps(1, end); }
  95.07%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-compass .la-compass__needle, .la-compass .la-compass__fx-ink, .la-compass .la-compass__fx-hole { animation: none !important; } }
`

export function CompassIcon({ size = 24, animate, className, ...props }: CompassIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-compass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-compass-lit-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-compass__fx-hole" cx="12" cy="12" r="10" fill="#000" stroke="none" />
          <path className="la-compass__needle" fill="#000" stroke="#000" d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
        </mask>
        <mask id={`la-compass-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-compass__fx-ink" cx="12" cy="12" r="10" fill="#000" stroke="none" />
          <circle className="la-compass__fx-hole" cx="12" cy="12" r="10" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#la-compass-dry-${uid})`}>
        <path className="la-compass__needle" d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </g>
      <g mask={`url(#la-compass-lit-${uid})`}>
        <circle className="la-compass__fx-ink" cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CompassIcon
