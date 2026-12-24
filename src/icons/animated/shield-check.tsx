import { type SVGProps, useId } from 'react'

export interface ShieldCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Protected: ink closes in from the rim until the shield is solid, the check is ticked on it in one white stroke
// and held, and the shield opens up again from the middle.
const css = `
.la-shield-check .la-shield-check__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-check .la-shield-check__fx-flick { opacity: 0; }
.la-shield-check .la-shield-check__fx-ink { opacity: 0; }
.la-shield-check:hover .la-shield-check__hole, .la-shield-check.la-on .la-shield-check__hole { animation: la-shield-check-hole 1.05s both; }
.la-shield-check:hover .la-shield-check__fx-ink, .la-shield-check.la-on .la-shield-check__fx-ink { animation: la-shield-check-fx-ink 1.05s both; }
.la-shield-check:hover .la-shield-check__fx-flick, .la-shield-check.la-on .la-shield-check__fx-flick { animation: la-shield-check-fx-flick 1.05s both; }
@keyframes la-shield-check-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.95%, 100% { transform: none; }
}
@keyframes la-shield-check-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-shield-check-fx-flick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  22.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.86%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-check .la-shield-check__hole, .la-shield-check .la-shield-check__fx-ink, .la-shield-check .la-shield-check__fx-flick { animation: none !important; } }
`

export function ShieldCheckIcon({ size = 24, animate, className, ...props }: ShieldCheckIconProps) {
  const id = `la-shield-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shield-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-shield-check__fx-flick" pathLength={1} d="m15 10-4 4-2-2" />
            <path className="la-shield-check__hole" fill="#000" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-shield-check__hole" fill="#fff" stroke="#fff" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m9 12 2 2 4-4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-shield-check__fx-ink" fill="currentColor" stroke="none" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
    </svg>
  )
}

export default ShieldCheckIcon
