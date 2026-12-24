import type { SVGProps } from 'react'

export interface ShieldUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Account protected: the shield opens at the top and sinks down both sides, leaving the person in the open; then it runs
// up round them again, closes over their head and turns bold for a moment.
const css = `
.la-shield-user:hover .la-shield-user__rim, .la-shield-user.la-on .la-shield-user__rim { animation: la-shield-user-rim .95s both; }
@keyframes la-shield-user-rim {
  0% { stroke-dasharray: 1 0; stroke-dashoffset: .278; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.211% { stroke-dasharray: .36 .64; stroke-dashoffset: -.042; stroke-width: 2; animation-timing-function: linear; }
  31.579% { stroke-dasharray: .36 .64; stroke-dashoffset: -.042; stroke-width: 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.947% { stroke-dasharray: 1 0; stroke-dashoffset: .278; stroke-width: 2; animation-timing-function: steps(1, end); }
  59.053% { stroke-dasharray: 1.05 1; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.211% { stroke-dasharray: 1.05 1; stroke-dashoffset: 0; stroke-width: 3.6; animation-timing-function: linear; }
  77.895% { stroke-dasharray: 1.05 1; stroke-dashoffset: 0; stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.895%, 100% { stroke-dasharray: 1.05 1; stroke-dashoffset: 0; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-user .la-shield-user__rim { animation: none !important; } }
`

export function ShieldUserIcon({ size = 24, animate, className, ...props }: ShieldUserIconProps) {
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
      className={`la-shield-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shield-user__rim" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" pathLength={1} />
      <path d="M6.376 18.91a6 6 0 0 1 11.249.003" />
      <circle cx="12" cy="11" r="4" />
    </svg>
  )
}

export default ShieldUserIcon
