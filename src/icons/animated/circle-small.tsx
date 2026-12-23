import type { SVGProps } from 'react'

export interface CircleSmallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dribbled: small enough to have room, the circle is a ball. It is lifted, dropped faster and faster onto the floor of the
// frame, flattens there for a moment, bounces back up lower than before, lands again, and the second bounce just carries
// it back to its place, where it runs out of speed.
const css = `
.la-circle-small .la-circle-small__ball { transform-box: view-box; transform-origin: 12px 19px; }
.la-circle-small:hover .la-circle-small__ball, .la-circle-small.la-on .la-circle-small__ball { animation: la-circle-small-dribble 1.15s both; }
@keyframes la-circle-small-dribble {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21% { transform: translateY(-4.6px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  37% { transform: translateY(4.6px); animation-timing-function: ease-out; }
  41%, 43% { transform: translateY(4.6px) scale(1.14, .85); animation-timing-function: ease-in; }
  46% { transform: translateY(4.6px); animation-timing-function: cubic-bezier(.1, .4, .5, 1); }
  61% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  75% { transform: translateY(4.6px); animation-timing-function: ease-out; }
  78%, 79% { transform: translateY(4.6px) scale(1.1, .88); animation-timing-function: ease-in; }
  81% { transform: translateY(4.6px); animation-timing-function: cubic-bezier(.1, .4, .5, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-small .la-circle-small__ball { animation: none !important; } }
`

export function CircleSmallIcon({ size = 24, animate, className, ...props }: CircleSmallIconProps) {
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
      className={`la-circle-small${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle-small__ball" cx="12" cy="12" r="6" />
    </svg>
  )
}

export default CircleSmallIcon
