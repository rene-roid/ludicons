import type { SVGProps } from 'react'

export interface CircleDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Roulette: the ball is flicked out to the rim, races round the inside of the ring, and as it runs out of speed it spirals
// back in and rolls to a stop in the middle. Its angle and its distance from the centre are one transform, so it never
// leaves its curve; it runs over 1u clear of the ring.
const css = `
.la-circle-dot .la-circle-dot__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-dot:hover .la-circle-dot__ball, .la-circle-dot.la-on .la-circle-dot__ball { animation: la-circle-dot-roll 1.1s both; }
@keyframes la-circle-dot-roll {
  0% { transform: rotate(-90deg) translateX(0); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  16% { transform: rotate(0deg) translateX(5.8px); animation-timing-function: linear; }
  52% { transform: rotate(400deg) translateX(5.8px); animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  96%, 98.9% { transform: rotate(720deg) translateX(0); animation-timing-function: step-end; }
  99%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dot .la-circle-dot__ball { animation: none !important; } }
`

export function CircleDotIcon({ size = 24, animate, className, ...props }: CircleDotIconProps) {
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
      className={`la-circle-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle-dot__ball" cx="12" cy="12" r="1" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleDotIcon
