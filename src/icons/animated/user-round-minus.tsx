import type { SVGProps } from 'react'

export interface UserRoundMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the minus draws back and is struck again, and as it lands the outline of the person breaks up into dashes, an
// empty seat; after a beat it closes up whole again.
const css = `
.la-user-round-minus:hover .la-user-round-minus__minus, .la-user-round-minus.la-on .la-user-round-minus__minus { animation: la-user-round-minus-minus 1s both; }
.la-user-round-minus:hover .la-user-round-minus__shoulders, .la-user-round-minus.la-on .la-user-round-minus__shoulders { animation: la-user-round-minus-shoulders 1s both; }
.la-user-round-minus:hover .la-user-round-minus__head, .la-user-round-minus.la-on .la-user-round-minus__head { animation: la-user-round-minus-head 1s both; }
@keyframes la-user-round-minus-minus {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  30%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-minus-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29% { stroke-width: 2; stroke-dasharray: 4.622 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 64% { stroke-width: 1.4; stroke-dasharray: 1.5 3.122; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2; stroke-dasharray: 4.622 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-round-minus-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29% { stroke-width: 2; stroke-dasharray: 5.236 0; stroke-dashoffset: -1.309; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 64% { stroke-width: 1.4; stroke-dasharray: 1.4 3.836; stroke-dashoffset: -3.227; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2; stroke-dasharray: 5.236 0; stroke-dashoffset: -1.309; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-minus .la-user-round-minus__minus, .la-user-round-minus .la-user-round-minus__shoulders, .la-user-round-minus .la-user-round-minus__head { animation: none !important; } }
`

export function UserRoundMinusIcon({ size = 24, animate, className, ...props }: UserRoundMinusIconProps) {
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
      className={`la-user-round-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-round-minus__shoulders" d="M2 21a8 8 0 0 1 13.292-6" />
      <circle className="la-user-round-minus__head" cx="10" cy="8" r="5" />
      <path className="la-user-round-minus__minus" pathLength={1} d="M22 19h-6" />
    </svg>
  )
}

export default UserRoundMinusIcon
