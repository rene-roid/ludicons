import type { SVGProps } from 'react'

export interface CircleXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crossed out: one stroke of the X draws back up towards the rim and strikes down across the ring, then the other does
// the same from its own side: slash, slash. Each blow knocks the ring a pixel the way it was struck, and it eases home.
const css = `
.la-circle-x:hover .la-circle-x__ring, .la-circle-x.la-on .la-circle-x__ring { animation: la-circle-x-knock 1s both; }
.la-circle-x:hover .la-circle-x__first, .la-circle-x.la-on .la-circle-x__first { animation: la-circle-x-first 1s both; }
.la-circle-x:hover .la-circle-x__second, .la-circle-x.la-on .la-circle-x__second { animation: la-circle-x-second 1s both; }
@keyframes la-circle-x-first {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 20% { transform: translate(1.3px, -1.3px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-circle-x-second {
  0%, 29% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45%, 49% { transform: translate(-1.3px, -1.3px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-circle-x-knock {
  0%, 28% { transform: none; animation-timing-function: steps(1, start); }
  29%, 35% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  48%, 57% { transform: none; animation-timing-function: steps(1, start); }
  58%, 65% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-x .la-circle-x__ring, .la-circle-x .la-circle-x__first, .la-circle-x .la-circle-x__second { animation: none !important; } }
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
      <g className="la-circle-x__ring">
        <circle cx="12" cy="12" r="10" />
        <path className="la-circle-x__first" pathLength={1} d="m15 9-6 6" />
        <path className="la-circle-x__second" pathLength={1} d="m9 9 6 6" />
      </g>
    </svg>
  )
}

export default CircleXIcon
