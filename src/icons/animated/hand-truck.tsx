import type { SVGProps } from 'react'

export interface HandTruckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moving day: the loaded truck is stood upright with a thud, then heaved back onto its wheel and rolled off.
const css = `
.la-hand-truck .la-hand-truck__truck { transform-box: view-box; transform-origin: 10px 20px; }
.la-hand-truck:hover .la-hand-truck__truck, .la-hand-truck.la-on .la-hand-truck__truck { animation: la-hand-truck-tip 1.1s both; }
@keyframes la-hand-truck-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24%, 40% { transform: translateX(-2.6px) rotate(23deg); animation-timing-function: ease-in-out; }
  70% { transform: translateX(-1.4px) rotate(3deg); animation-timing-function: ease-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-truck .la-hand-truck__truck { animation: none !important; } }
`

export function HandTruckIcon({ size = 24, animate, className, ...props }: HandTruckIconProps) {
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
      className={`la-hand-truck${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-truck__truck">
        <path d="m15.614 7.108-2.115-4.53a1 1 0 0 0-1.329-.484l-2.3 1.073a1 1 0 0 0-.484 1.33l4.783 10.247a1 1 0 0 0 1.329.483l5.925-2.765a1 1 0 0 0 .483-1.329l-2.245-4.81a1 1 0 0 0-1.329-.484l-6.831 3.188" />
        <path d="M2 3.268a2 2 0 0 1 2.812.886l7 15a2 2 0 0 0 2.659.967L20 17.54" />
        <circle cx="10" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default HandTruckIcon
