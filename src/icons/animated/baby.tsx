import { type SVGProps } from 'react'

export interface BabyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A curl of its own: the baby looks up as its one curl of hair unrolls, watches it roll up again, and looks back at you with a
// blink.
const css = `
.la-baby .la-baby__eye { transform-box: fill-box; transform-origin: center; }
.la-baby:hover .la-baby__hair, .la-baby.la-on .la-baby__hair { animation: la-baby-curl 1.1s both; }
.la-baby:hover .la-baby__eye, .la-baby.la-on .la-baby__eye { animation: la-baby-look 1.1s both; }
@keyframes la-baby-curl {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.225; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-baby-look {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 66% { transform: translate(.7px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87% { transform: scale(1.2, .2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baby .la-baby__hair, .la-baby .la-baby__eye { animation: none !important; } }
`

export function BabyIcon({ size = 24, animate, className, ...props }: BabyIconProps) {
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
      className={`la-baby${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
      <path className="la-baby__eye" d="M15 12h.01" />
      <path className="la-baby__hair" pathLength={1} d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
      <path className="la-baby__eye" d="M9 12h.01" />
    </svg>
  )
}

export default BabyIcon
