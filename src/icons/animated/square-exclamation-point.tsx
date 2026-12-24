import { type SVGProps, useId } from 'react'

export interface SquareExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: ink closes in from the frame until it is one solid box, the stem of the exclamation mark comes down it
// in white, its dot lands under it, and the box opens up again from the middle.
const css = `
.la-square-exclamation-point .la-square-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-exclamation-point .la-square-exclamation-point__fx-ink { opacity: 0; }
.la-square-exclamation-point .la-square-exclamation-point__fx-stem, .la-square-exclamation-point .la-square-exclamation-point__fx-dot { opacity: 0; }
.la-square-exclamation-point .la-square-exclamation-point__fx-dot { transform-box: view-box; transform-origin: 12px 16px; }
.la-square-exclamation-point:hover .la-square-exclamation-point__hole, .la-square-exclamation-point.la-on .la-square-exclamation-point__hole { animation: la-square-exclamation-point-hole 1.05s both; }
.la-square-exclamation-point:hover .la-square-exclamation-point__fx-ink, .la-square-exclamation-point.la-on .la-square-exclamation-point__fx-ink { animation: la-square-exclamation-point-ink 1.05s both; }
.la-square-exclamation-point:hover .la-square-exclamation-point__fx-stem, .la-square-exclamation-point.la-on .la-square-exclamation-point__fx-stem { animation: la-square-exclamation-point-stem 1.05s both; }
.la-square-exclamation-point:hover .la-square-exclamation-point__fx-dot, .la-square-exclamation-point.la-on .la-square-exclamation-point__fx-dot { animation: la-square-exclamation-point-dot 1.05s both; }
@keyframes la-square-exclamation-point-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  17.14%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-square-exclamation-point-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; }
}
@keyframes la-square-exclamation-point-stem {
  0% { opacity: 0; stroke-dasharray: .3636 2; stroke-dashoffset: 0.3; animation-timing-function: steps(1, end); }
  18.1% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: 0.3; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38.1%, 100% { opacity: 1; stroke-dasharray: .3636 2; stroke-dashoffset: -0.6364; }
}
@keyframes la-square-exclamation-point-dot {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.81% { opacity: 1; transform: scale(1.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.24%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-exclamation-point .la-square-exclamation-point__hole, .la-square-exclamation-point .la-square-exclamation-point__fx-ink, .la-square-exclamation-point .la-square-exclamation-point__fx-stem, .la-square-exclamation-point .la-square-exclamation-point__fx-dot { animation: none !important; } }
`

export function SquareExclamationPointIcon({ size = 24, animate, className, ...props }: SquareExclamationPointIconProps) {
  const id = `la-square-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-square-exclamation-point__fx-stem" pathLength={1} d="M12 1v11" />
            <path className="la-square-exclamation-point__fx-dot" d="M12 16h.01" />
          </g>
          <rect className="la-square-exclamation-point__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-square-exclamation-point__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#000" stroke="none" />
          <rect className="la-square-exclamation-point__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <line x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-exclamation-point__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareExclamationPointIcon
