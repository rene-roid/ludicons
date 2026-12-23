import type { SVGProps } from 'react'

export interface RocketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Liftoff: the rocket sinks back as its flame draws in, then the flame flares and it blasts out of the frame;
// it comes back up from below on a long flame and eases into place as the engine throttles down.
const css = `
.la-rocket { overflow: visible; }
.la-rocket__ship { transform-box: view-box; }
.la-rocket__flame { transform-box: view-box; transform-origin: 8.5px 15.5px; }
.la-rocket:hover .la-rocket__ship, .la-rocket.la-on .la-rocket__ship { animation: la-rocket-ship 1.25s both; }
.la-rocket:hover .la-rocket__flame, .la-rocket.la-on .la-rocket__flame { animation: la-rocket-flame 1.25s both; }
@keyframes la-rocket-ship {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  17% { transform: translate(-1px, 1px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  36% { transform: translate(9px, -9px); opacity: 1; animation-timing-function: linear; }
  44% { transform: translate(20px, -20px); opacity: 0; animation-timing-function: steps(1, end); }
  50% { transform: translate(-20px, 20px); opacity: 0; animation-timing-function: linear; }
  59% { transform: translate(-10px, 10px); opacity: 1; animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  95%, 100% { transform: none; opacity: 1; }
}
@keyframes la-rocket-flame {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22% { transform: scale(1.42); animation-timing-function: ease-in-out; }
  28% { transform: scale(1.2); animation-timing-function: ease-in-out; }
  36%, 62% { transform: scale(1.45); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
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
