import type { SVGProps } from 'react'

export interface SquareXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crossed out: one stroke of the X draws back up into its corner of the box and strikes down across it, then the other
// does the same from its own corner: slash, slash. Each blow knocks the box the way it was struck, and it eases home.
const css = `
.la-square-x:hover .la-square-x__box, .la-square-x.la-on .la-square-x__box { animation: la-square-x-knock 1s both; }
.la-square-x:hover .la-square-x__first, .la-square-x.la-on .la-square-x__first { animation: la-square-x-first 1s both; }
.la-square-x:hover .la-square-x__second, .la-square-x.la-on .la-square-x__second { animation: la-square-x-second 1s both; }
@keyframes la-square-x-first {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 20% { transform: translate(2.4px, -2.4px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-square-x-second {
  0%, 29% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45%, 49% { transform: translate(-2.4px, -2.4px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-square-x-knock {
  0%, 28% { transform: none; animation-timing-function: steps(1, start); }
  29%, 35% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  48%, 57% { transform: none; animation-timing-function: steps(1, start); }
  58%, 65% { transform: translate(2px, 2px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-x .la-square-x__box, .la-square-x .la-square-x__first, .la-square-x .la-square-x__second { animation: none !important; } }
`

export function SquareXIcon({ size = 24, animate, className, ...props }: SquareXIconProps) {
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
      className={`la-square-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-x__box">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path className="la-square-x__first" pathLength={1} d="m15 9-6 6" />
        <path className="la-square-x__second" pathLength={1} d="m9 9 6 6" />
      </g>
    </svg>
  )
}

export default SquareXIcon
