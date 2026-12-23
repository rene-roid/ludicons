import { useId, type SVGProps } from 'react'

export interface ShieldHalfIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The shield twists to cover both flanks: its centre ridge swings left as it leans back and right as it bashes
// forward, then it faces front again.
const css = `
.la-shield-half .la-shield-half__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-half:hover .la-shield-half__guard, .la-shield-half.la-on .la-shield-half__guard { animation: la-shield-half-guard 1s both; }
.la-shield-half:hover .la-shield-half__ridge, .la-shield-half.la-on .la-shield-half__ridge { animation: la-shield-half-twist 1s both; }
@keyframes la-shield-half-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-half-twist {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: translateX(-3.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(3.7px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-half .la-shield-half__guard, .la-shield-half .la-shield-half__ridge { animation: none !important; } }
`

export function ShieldHalfIcon({ size = 24, animate, className, ...props }: ShieldHalfIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-half${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-half-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <g className="la-shield-half__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g clipPath={`url(#la-shield-half-${id})`}>
          <path className="la-shield-half__ridge" d="M12 22V2" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldHalfIcon
