import { type SVGProps } from 'react'

export interface RocketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lift-off: the rocket settles back for a moment, the engine lights and pushes it up along its nose with a long
// flame, and as the flame dies down it glides back to its place.
const css = `
.la-rocket { overflow: visible; }
.la-rocket .la-rocket__flame { transform-box: view-box; transform-origin: 8px 16px; }
.la-rocket:hover .la-rocket__ship, .la-rocket.la-on .la-rocket__ship { animation: la-rocket-ship 0.95s both; }
.la-rocket:hover .la-rocket__flame, .la-rocket.la-on .la-rocket__flame { animation: la-rocket-flame 0.95s both; }
@keyframes la-rocket-ship {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.89% { transform: translate(-.7px, .7px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  42.11%, 49.47% { transform: translate(2.6px, -2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-rocket-flame {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.89% { transform: scale(.8); stroke-width: 2.2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  34.74% { transform: scale(1.5); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26% { transform: scale(1.25); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.79% { transform: scale(1.45); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.53%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-rocket .la-rocket__ship, .la-rocket .la-rocket__flame { animation: none !important; } }
`

export function RocketIcon({ size = 24, animate, className, ...props }: RocketIconProps) {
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
      className={`la-rocket${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rocket__ship">
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        <path className="la-rocket__flame" d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
        <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
      </g>
    </svg>
  )
}

export default RocketIcon
