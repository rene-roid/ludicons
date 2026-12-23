import type { SVGProps } from 'react'

export interface SquareCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut (the code family's snap): the two angle brackets open wide like jaws, back toward the walls, then snap together
// until their open ends meet and they lock into one closed diamond; they hold it a beat and ease back apart.
const css = `
.la-square-code .la-square-code__left, .la-square-code .la-square-code__right { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-code:hover .la-square-code__left, .la-square-code.la-on .la-square-code__left { animation: la-square-code-left 1.1s both; }
.la-square-code:hover .la-square-code__right, .la-square-code.la-on .la-square-code__right { animation: la-square-code-right 1.1s both; }
@keyframes la-square-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translateX(-0.9px) scaleY(1.3); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  36%, 54% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translateX(0.9px) scaleY(1.3); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  36%, 54% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-code .la-square-code__left, .la-square-code .la-square-code__right { animation: none !important; } }
`

export function SquareCodeIcon({ size = 24, animate, className, ...props }: SquareCodeIconProps) {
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
      className={`la-square-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-code__left" d="m10 9-3 3 3 3" />
      <path className="la-square-code__right" d="m14 15 3-3-3-3" />
    </svg>
  )
}

export default SquareCodeIcon
