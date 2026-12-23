import type { SVGProps } from 'react'

export interface ScooterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bunny hop: the rider pulls the bars and the front wheel lifts, the whole scooter pops off the ground, tips
// forward in the air, and lands front wheel first, then back wheel.
const css = `
.la-scooter { overflow: visible; }
.la-scooter__hop { transform-box: view-box; transform-origin: 4.5px 17.5px; }
.la-scooter:hover .la-scooter__hop, .la-scooter.la-on .la-scooter__hop { animation: la-scooter-hop 1.05s both; }
@keyframes la-scooter-hop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  32% { transform: translateX(-.5px) rotate(-22deg); animation-timing-function: cubic-bezier(.3, .2, .4, 1); }
  48% { transform: translate(1px, -5.5px) rotate(-4deg); animation-timing-function: ease-in-out; }
  56% { transform: translate(1.6px, -5.5px) rotate(8deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  67% { transform: translate(2px, -3.9px) rotate(15deg); animation-timing-function: cubic-bezier(.5, .2, .9, .7); }
  76% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scooter .la-scooter__hop { animation: none !important; } }
`

export function ScooterIcon({ size = 24, animate, className, ...props }: ScooterIconProps) {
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
      className={`la-scooter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-scooter__hop">
        <path d="M21 4h-3.5l2 11.05" />
        <path d="M6.95 17h5.142c.523 0 .95-.406 1.063-.916a6.5 6.5 0 0 1 5.345-5.009" />
        <circle cx="19.5" cy="17.5" r="2.5" />
        <circle cx="4.5" cy="17.5" r="2.5" />
      </g>
    </svg>
  )
}

export default ScooterIcon
