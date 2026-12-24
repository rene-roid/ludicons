import { type SVGProps, useId } from 'react'

export interface CircleXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: ink closes in from the ring until the button is one solid disc, the X is struck across it in white with
// two strokes, one after the other, and the disc opens up again from the middle.
const css = `
.la-circle-x .la-circle-x__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-x .la-circle-x__fx-ink { opacity: 0; }
.la-circle-x .la-circle-x__fx-cut-1, .la-circle-x .la-circle-x__fx-cut-2 { opacity: 0; }
.la-circle-x:hover .la-circle-x__hole, .la-circle-x.la-on .la-circle-x__hole { animation: la-circle-x-hole 1.05s both; }
.la-circle-x:hover .la-circle-x__fx-ink, .la-circle-x.la-on .la-circle-x__fx-ink { animation: la-circle-x-ink 1.05s both; }
.la-circle-x:hover .la-circle-x__fx-cut-1, .la-circle-x.la-on .la-circle-x__fx-cut-1 { animation: la-circle-x-cut-1 1.05s both; }
.la-circle-x:hover .la-circle-x__fx-cut-2, .la-circle-x.la-on .la-circle-x__fx-cut-2 { animation: la-circle-x-cut-2 1.05s both; }
@keyframes la-circle-x-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19%, 70.48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-circle-x-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@keyframes la-circle-x-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-x-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  38%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-x .la-circle-x__hole, .la-circle-x .la-circle-x__fx-ink, .la-circle-x .la-circle-x__fx-cut-1, .la-circle-x .la-circle-x__fx-cut-2 { animation: none !important; } }
`

export function CircleXIcon({ size = 24, animate, className, ...props }: CircleXIconProps) {
  const id = `la-circle-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-circle-x__fx-cut-1" pathLength={1} d="m15 9-6 6" />
            <path className="la-circle-x__fx-cut-2" pathLength={1} d="m9 9 6 6" />
            <circle className="la-circle-x__hole" cx="12" cy="12" r="10" fill="#000" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-circle-x__hole" cx="12" cy="12" r="10" fill="#fff" stroke="#fff" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-x__fx-ink" cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleXIcon
