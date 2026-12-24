import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BadgeInfoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge turns solid from the rim inwards, and its "i" ducks down and stands up tall with its dot held high, like
// the one in info; then the badge opens up again from the middle.
const css = `
.la-badge-info .la-badge-info__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-info .la-badge-info__fx-ink { opacity: 0; }
.la-badge-info:hover .la-badge-info__hole, .la-badge-info.la-on .la-badge-info__hole { animation: la-badge-info-hole 1.15s both; }
.la-badge-info:hover .la-badge-info__fx-ink, .la-badge-info.la-on .la-badge-info__fx-ink { animation: la-badge-info-fx-ink 1.15s both; }
.la-badge-info:hover .la-badge-info__i-stem, .la-badge-info.la-on .la-badge-info__i-stem { animation: la-badge-info-i-stem 1.15s both; }
.la-badge-info:hover .la-badge-info__i-dot, .la-badge-info.la-on .la-badge-info__i-dot { animation: la-badge-info-i-dot 1.15s both; }
@keyframes la-badge-info-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13.04%, 78.26% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  95.65%, 100% { transform: scale(1); }
}
@keyframes la-badge-info-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.09% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-info-i-stem {
  0%, 17.39% { transform: none; stroke-width: 2px; stroke-dasharray: 0.714 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.43%, 33.91% { transform: translateY(0.4px); stroke-width: 2.6px; stroke-dasharray: 0.18 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46.96%, 60.87% { transform: translateY(0.7px); stroke-width: 3.2px; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  78.26% { transform: none; stroke-width: 2px; stroke-dasharray: 0.714 3; }
  96.52% { transform: none; stroke-width: 2px; stroke-dasharray: 0.714 3; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-width: 2px; stroke-dasharray: 1.05 3; }
}
@keyframes la-badge-info-i-dot {
  0%, 17.39% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.43%, 33.91% { transform: translateY(4px); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46.96%, 60.87% { transform: translateY(-1.5px); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  78.26% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-info .la-badge-info__hole, .la-badge-info .la-badge-info__fx-ink, .la-badge-info .la-badge-info__i-stem, .la-badge-info .la-badge-info__i-dot { animation: none !important; } }
`

export function BadgeInfoIcon({ size = 24, animate, className, ...props }: BadgeInfoIconProps) {
  const id = `la-badge-info-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-badge-info${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-info__i-stem" pathLength={1} d="M12 16v-5.6" />
            <path className="la-badge-info__i-dot" d="M12 8h.01" />
            <path className="la-badge-info__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-info__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <line x1="12" x2="12" y1="16" y2="12" />
        <line x1="12" x2="12.01" y1="8" y2="8" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-info__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgeInfoIcon
