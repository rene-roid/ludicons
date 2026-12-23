import type { SVGProps } from 'react'

export interface TriangleRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A ramp: a ball drops onto the top of the slope, the wedge takes it with a rigid 1px dip, and the ball rolls down the
// slope, faster and faster, and shoots off the low end out of the frame.
const css = `
.la-triangle-right { overflow: visible; }
.la-triangle-right .la-triangle-right__fx-ball { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-triangle-right:hover .la-triangle-right__wedge, .la-triangle-right.la-on .la-triangle-right__wedge { animation: la-triangle-right-take 1.1s both; }
.la-triangle-right:hover .la-triangle-right__fx-ball, .la-triangle-right.la-on .la-triangle-right__fx-ball { animation: la-triangle-right-roll 1.1s both; }
@keyframes la-triangle-right-take {
  0%, 23.9% { transform: none; animation-timing-function: steps(1, end); }
  24%, 29% { transform: translateY(1px); animation-timing-function: ease-out; }
  44%, 100% { transform: none; }
}
@keyframes la-triangle-right-roll {
  0% { transform: scale(0); opacity: 0; animation-timing-function: steps(1, end); }
  2% { transform: translate(0px, -7px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  24%, 30% { transform: translate(0px, 1px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .85, .65); }
  74% { transform: translate(-13.6px, 11px); opacity: 1; animation-timing-function: linear; }
  84% { transform: translate(-19px, 14.6px); opacity: 1; animation-timing-function: steps(1, end); }
  84.1%, 100% { transform: scale(0); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-right .la-triangle-right__wedge, .la-triangle-right .la-triangle-right__fx-ball { animation: none !important; } }
`

export function TriangleRightIcon({ size = 24, animate, className, ...props }: TriangleRightIconProps) {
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
      className={`la-triangle-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-triangle-right__wedge" d="M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z" />
      <circle className="la-triangle-right__fx-ball" cx="15.4" cy="3.1" r="2" fill="currentColor" />
    </svg>
  )
}

export default TriangleRightIcon
