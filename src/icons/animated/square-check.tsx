import { type SVGProps, useId } from 'react'

export interface SquareCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: ink closes in from the frame until it is one solid box, the check is ticked on it in white in one stroke
// and held, and the box opens up again from the middle.
const css = `
.la-square-check .la-square-check__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-check .la-square-check__fx-ink { opacity: 0; }
.la-square-check .la-square-check__fx-flick { opacity: 0; }
.la-square-check:hover .la-square-check__hole, .la-square-check.la-on .la-square-check__hole { animation: la-square-check-hole 1.05s both; }
.la-square-check:hover .la-square-check__fx-ink, .la-square-check.la-on .la-square-check__fx-ink { animation: la-square-check-ink 1.05s both; }
.la-square-check:hover .la-square-check__fx-flick, .la-square-check.la-on .la-square-check__fx-flick { animation: la-square-check-flick 1.05s both; }
@keyframes la-square-check-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-square-check-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-square-check-flick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-check .la-square-check__hole, .la-square-check .la-square-check__fx-ink, .la-square-check .la-square-check__fx-flick { animation: none !important; } }
`

export function SquareCheckIcon({ size = 24, animate, className, ...props }: SquareCheckIconProps) {
  const id = `la-square-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-square-check__fx-flick" pathLength={1} d="m16 9-5.5 5.5L8 12" />
          </g>
          <rect className="la-square-check__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-square-check__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#000" stroke="none" />
          <rect className="la-square-check__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m16 9-5.5 5.5L8 12" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-check__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareCheckIcon
