import type { SVGProps } from 'react'

export interface CapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tipping the cap: it is pinched by the peak and lifted clear off the head, then tipped sharply forward by its
// peak in a greeting, held there a beat, and set back down.
const css = `
.la-cap__cap { transform-box: view-box; transform-origin: 3px 15px; }
.la-cap:hover .la-cap__cap, .la-cap.la-on .la-cap__cap { animation: la-cap-tip 1s both; }
@keyframes la-cap-tip {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translateY(.5px) rotate(-3deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { transform: translateY(-3px) rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 58% { transform: translateY(-2.6px) rotate(24deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cap .la-cap__cap { animation: none !important; } }
`

export function CapIcon({ size = 24, animate, className, ...props }: CapIconProps) {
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
      className={`la-cap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cap__cap">
        <path d="M11.04 4.017a12 12 0 0 0-2.631 11.101" />
        <path d="M5 16c3.298 0 6-3 10-3a8 8 0 0 1 6.81 3.799 1.33 1.33 0 0 1 .19.701.5.5 0 0 1-.5.5c-.732.001-2.04-1.004-3.5-1-3.005.008-5.197 2.982-8 3-2.761 0-5-1.79-5-4-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1 1 19 12.5a8.6 8.6 0 0 1-.131 1.496" />
      </g>
    </svg>
  )
}

export default CapIcon
