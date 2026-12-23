import type { SVGProps } from 'react'

export interface BusFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Kneeling bus: at the stop the body lowers itself over one front wheel to the kerb so people can step on, holds
// there a beat while the destination sign rolls on to the next stop, then the suspension lifts it level again.
const css = `
.la-bus-front__body { transform-box: view-box; transform-origin: 18px 19px; }
.la-bus-front:hover .la-bus-front__body, .la-bus-front.la-on .la-bus-front__body { animation: la-bus-front-kneel 1.15s both; }
.la-bus-front:hover .la-bus-front__sign, .la-bus-front.la-on .la-bus-front__sign { animation: la-bus-front-sign 1.15s both; }
@keyframes la-bus-front-kneel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  14% { transform: rotate(1.5deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  42%, 58% { transform: translateX(.6px) rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-bus-front-sign {
  0%, 38% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  74%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-bus-front .la-bus-front__body, .la-bus-front .la-bus-front__sign { animation: none !important; } }
`

export function BusFrontIcon({ size = 24, animate, className, ...props }: BusFrontIconProps) {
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
      className={`la-bus-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 19v2" />
      <path d="M18 21v-2" />
      <g className="la-bus-front__body">
        <path d="M4 6 2 7" />
        <path className="la-bus-front__sign" pathLength={1} d="M10 6h4" />
        <path d="m22 7-2-1" />
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16" />
        <path d="M8 15h.01" />
        <path d="M16 15h.01" />
      </g>
    </svg>
  )
}

export default BusFrontIcon
