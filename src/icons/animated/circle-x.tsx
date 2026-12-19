import type { SVGProps } from 'react'

export interface CircleXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No!: the X leans back the other way, then shakes its head hard side to side, turning into every swing like a head
// saying no (2.6u and 12° at most, so its arms stay 1.5u clear of the ring), each swing a little smaller, and eases
// back to rest. The ring holds still.
const css = `
.la-circle-x .la-circle-x__x { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-x:hover .la-circle-x__x, .la-circle-x.la-on .la-circle-x__x { animation: la-circle-x-no .9s both; }
@keyframes la-circle-x-no {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateX(1.2px) rotate(6deg); animation-timing-function: ease-in-out; }
  29% { transform: translateX(-2.6px) rotate(-12deg); animation-timing-function: ease-in-out; }
  42% { transform: translateX(2.6px) rotate(12deg); animation-timing-function: ease-in-out; }
  55% { transform: translateX(-2px) rotate(-9deg); animation-timing-function: ease-in-out; }
  67% { transform: translateX(1.2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-x .la-circle-x__x { animation: none !important; } }
`

export function CircleXIcon({ size = 24, animate, className, ...props }: CircleXIconProps) {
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
      className={`la-circle-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-x__x">
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </g>
    </svg>
  )
}

export default CircleXIcon
