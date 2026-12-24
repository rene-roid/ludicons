import type { SVGProps } from 'react'

export interface UserRoundXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the X is struck again, one stroke after the other, and on the second the person's outline breaks up into
// dashes, an empty seat; after a beat it closes up whole again.
const css = `
.la-user-round-x:hover .la-user-round-x__stroke-1, .la-user-round-x.la-on .la-user-round-x__stroke-1 { animation: la-user-round-x-stroke-1 .95s both; }
.la-user-round-x:hover .la-user-round-x__stroke-2, .la-user-round-x.la-on .la-user-round-x__stroke-2 { animation: la-user-round-x-stroke-2 .95s both; }
.la-user-round-x:hover .la-user-round-x__shoulders, .la-user-round-x.la-on .la-user-round-x__shoulders { animation: la-user-round-x-shoulders .95s both; }
.la-user-round-x:hover .la-user-round-x__head, .la-user-round-x.la-on .la-user-round-x__head { animation: la-user-round-x-head .95s both; }
@keyframes la-user-round-x-stroke-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  9.58% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  13.68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.21%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-x-stroke-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  9.58% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  28.42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.95%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-x-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.84% { stroke-width: 2; stroke-dasharray: 4.907 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26%, 66.32% { stroke-width: 1.4; stroke-dasharray: 1.4 3.507; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63% { stroke-width: 2; stroke-dasharray: 4.907 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.74%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-round-x-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.84% { stroke-width: 2; stroke-dasharray: 5.237 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26%, 66.32% { stroke-width: 1.4; stroke-dasharray: 1.5 3.737; stroke-dashoffset: -1.868; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63% { stroke-width: 2; stroke-dasharray: 5.237 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.74%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-x .la-user-round-x__stroke-1, .la-user-round-x .la-user-round-x__stroke-2, .la-user-round-x .la-user-round-x__shoulders, .la-user-round-x .la-user-round-x__head { animation: none !important; } }
`

export function UserRoundXIcon({ size = 24, animate, className, ...props }: UserRoundXIconProps) {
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
      className={`la-user-round-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-round-x__shoulders" d="M2 21a8 8 0 0 1 11.531-7.18" />
      <circle className="la-user-round-x__head" cx="10" cy="8" r="5" />
      <path className="la-user-round-x__stroke-1" pathLength={1} d="m21.5 16.5-5 5" />
      <path className="la-user-round-x__stroke-2" pathLength={1} d="m16.5 16.5 5 5" />
    </svg>
  )
}

export default UserRoundXIcon
