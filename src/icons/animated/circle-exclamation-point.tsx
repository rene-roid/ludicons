import { type SVGProps, useId } from 'react'

export interface CircleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: ink closes in from the ring until it is one solid badge, the stem of the exclamation mark comes down it
// in white, its dot lands under it, and the badge opens up again from the middle.
const css = `
.la-circle-exclamation-point .la-circle-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-exclamation-point .la-circle-exclamation-point__fx-ink { opacity: 0; }
.la-circle-exclamation-point .la-circle-exclamation-point__fx-stem, .la-circle-exclamation-point .la-circle-exclamation-point__fx-dot { opacity: 0; }
.la-circle-exclamation-point .la-circle-exclamation-point__fx-dot { transform-box: view-box; transform-origin: 12px 16px; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__hole, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__hole { animation: la-circle-exclamation-point-hole 1.05s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__fx-ink, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__fx-ink { animation: la-circle-exclamation-point-ink 1.05s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__fx-stem, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__fx-stem { animation: la-circle-exclamation-point-stem 1.05s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__fx-dot, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__fx-dot { animation: la-circle-exclamation-point-dot 1.05s both; }
@keyframes la-circle-exclamation-point-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-circle-exclamation-point-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-circle-exclamation-point-stem {
  0% { opacity: 0; stroke-dasharray: .3636 2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  8% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: 0.3; animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  30%, 100% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: -0.6364; }
}
@keyframes la-circle-exclamation-point-dot {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { opacity: 1; transform: scale(1.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-exclamation-point .la-circle-exclamation-point__hole, .la-circle-exclamation-point .la-circle-exclamation-point__fx-ink, .la-circle-exclamation-point .la-circle-exclamation-point__fx-stem, .la-circle-exclamation-point .la-circle-exclamation-point__fx-dot { animation: none !important; } }
`

export function CircleExclamationPointIcon({ size = 24, animate, className, ...props }: CircleExclamationPointIconProps) {
  const id = `la-circle-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-circle-exclamation-point__fx-stem" pathLength={1} d="M12 1v11" />
            <path className="la-circle-exclamation-point__fx-dot" d="M12 16h.01" />
          </g>
          <circle className="la-circle-exclamation-point__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-exclamation-point__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-exclamation-point__hole" cx="12" cy="12" r="9.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <line x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-exclamation-point__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleExclamationPointIcon
