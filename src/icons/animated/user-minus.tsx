import type { SVGProps } from 'react'

export interface UserMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the minus draws back and is struck again, and as it lands the outline of the person breaks up into dashes, an
// empty seat; after a beat it closes up whole again.
const css = `
.la-user-minus:hover .la-user-minus__minus, .la-user-minus.la-on .la-user-minus__minus { animation: la-user-minus-minus 1s both; }
.la-user-minus:hover .la-user-minus__shoulders, .la-user-minus.la-on .la-user-minus__shoulders { animation: la-user-minus-shoulders 1s both; }
.la-user-minus:hover .la-user-minus__head, .la-user-minus.la-on .la-user-minus__head { animation: la-user-minus-head 1s both; }
@keyframes la-user-minus-minus {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  30%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-minus-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29% { stroke-width: 2; stroke-dasharray: 4.513 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 64% { stroke-width: 1.4; stroke-dasharray: 1.5 3.013; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2; stroke-dasharray: 4.513 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-minus-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29% { stroke-width: 2; stroke-dasharray: 5.027 0; stroke-dashoffset: -1.257; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 64% { stroke-width: 1.4; stroke-dasharray: 1.4 3.627; stroke-dashoffset: -3.07; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2; stroke-dasharray: 5.027 0; stroke-dashoffset: -1.257; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-minus .la-user-minus__minus, .la-user-minus .la-user-minus__shoulders, .la-user-minus .la-user-minus__head { animation: none !important; } }
`

export function UserMinusIcon({ size = 24, animate, className, ...props }: UserMinusIconProps) {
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
      className={`la-user-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-minus__shoulders" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-minus__head" cx="9" cy="7" r="4" />
      <line className="la-user-minus__minus" pathLength={1} x1="22" x2="16" y1="11" y2="11" />
    </svg>
  )
}

export default UserMinusIcon
