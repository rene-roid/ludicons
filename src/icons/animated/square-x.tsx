import { type SVGProps, useId } from 'react'

export interface SquareXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: ink closes in from the frame until the button is one solid square, the X is struck across it in white
// with two strokes, one after the other, and the square opens up again from the middle (as circle-x).
const css = `
.la-square-x .la-square-x__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-x .la-square-x__fx-ink { opacity: 0; }
.la-square-x .la-square-x__fx-cut-1, .la-square-x .la-square-x__fx-cut-2 { opacity: 0; }
.la-square-x:hover .la-square-x__hole, .la-square-x.la-on .la-square-x__hole { animation: la-square-x-hole 1.05s both; }
.la-square-x:hover .la-square-x__fx-ink, .la-square-x.la-on .la-square-x__fx-ink { animation: la-square-x-fx-ink 1.05s both; }
.la-square-x:hover .la-square-x__fx-cut-1, .la-square-x.la-on .la-square-x__fx-cut-1 { animation: la-square-x-fx-cut-1 1.05s both; }
.la-square-x:hover .la-square-x__fx-cut-2, .la-square-x.la-on .la-square-x__fx-cut-2 { animation: la-square-x-fx-cut-2 1.05s both; }
@keyframes la-square-x-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19%, 70.48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-square-x-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@keyframes la-square-x-fx-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  31.43%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-x-fx-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  46.67%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-x .la-square-x__hole, .la-square-x .la-square-x__fx-ink, .la-square-x .la-square-x__fx-cut-1, .la-square-x .la-square-x__fx-cut-2 { animation: none !important; } }
`

export function SquareXIcon({ size = 24, animate, className, ...props }: SquareXIconProps) {
  const id = `la-square-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-square-x__fx-cut-1" pathLength={1} d="m15 9-6 6" />
            <path className="la-square-x__fx-cut-2" pathLength={1} d="m9 9 6 6" />
            <rect className="la-square-x__hole" x="3" y="3" width="18" height="18" rx="2" fill="#000" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-square-x__hole" x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="#fff" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-x__fx-ink" x="3" y="3" width="18" height="18" rx="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareXIcon
