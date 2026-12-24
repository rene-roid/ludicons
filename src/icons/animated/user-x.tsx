import type { SVGProps } from 'react'

export interface UserXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the X is struck again, one stroke after the other, and on the second the person's outline breaks up into
// dashes, an empty seat; after a beat it closes up whole again.
const css = `
.la-user-x:hover .la-user-x__stroke-1, .la-user-x.la-on .la-user-x__stroke-1 { animation: la-user-x-stroke-1 .95s both; }
.la-user-x:hover .la-user-x__stroke-2, .la-user-x.la-on .la-user-x__stroke-2 { animation: la-user-x-stroke-2 .95s both; }
.la-user-x:hover .la-user-x__shoulders, .la-user-x.la-on .la-user-x__shoulders { animation: la-user-x-shoulders .95s both; }
.la-user-x:hover .la-user-x__head, .la-user-x.la-on .la-user-x__head { animation: la-user-x-head .95s both; }
@keyframes la-user-x-stroke-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  9.58% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  13.68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.21%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-x-stroke-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  9.58% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  28.42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.95%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-x-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.84% { stroke-width: 2; stroke-dasharray: 5.268 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26%, 66.32% { stroke-width: 1.4; stroke-dasharray: 1.5 3.768; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63% { stroke-width: 2; stroke-dasharray: 5.268 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.74%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-x-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.84% { stroke-width: 2; stroke-dasharray: 5.026 0; stroke-dashoffset: -1.256; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26%, 66.32% { stroke-width: 1.4; stroke-dasharray: 1.4 3.626; stroke-dashoffset: -3.069; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63% { stroke-width: 2; stroke-dasharray: 5.026 0; stroke-dashoffset: -1.256; animation-timing-function: steps(1, end); }
  92.74%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-x .la-user-x__stroke-1, .la-user-x .la-user-x__stroke-2, .la-user-x .la-user-x__shoulders, .la-user-x .la-user-x__head { animation: none !important; } }
`

export function UserXIcon({ size = 24, animate, className, ...props }: UserXIconProps) {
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
      className={`la-user-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-x__shoulders" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-x__head" cx="9" cy="7" r="4" />
      <line className="la-user-x__stroke-1" pathLength={1} x1="22" x2="17" y1="8" y2="13" />
      <line className="la-user-x__stroke-2" pathLength={1} x1="17" x2="22" y1="8" y2="13" />
    </svg>
  )
}

export default UserXIcon
