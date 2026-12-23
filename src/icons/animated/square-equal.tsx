import type { SVGProps } from 'react'

export interface SquareEqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weighed: the sign is a pair of scales. It tips right down to the left, then all the way over to the right, and comes level:
// equal. The two bars swing as one beam about the middle of the box.
const css = `
.la-square-equal .la-square-equal__beam { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-equal:hover .la-square-equal__beam, .la-square-equal.la-on .la-square-equal__beam { animation: la-square-equal-weigh 1.15s both; }
@keyframes la-square-equal-weigh {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 32% { transform: rotate(-32deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 66% { transform: rotate(32deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-equal .la-square-equal__beam { animation: none !important; } }
`

export function SquareEqualIcon({ size = 24, animate, className, ...props }: SquareEqualIconProps) {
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
      className={`la-square-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-equal__beam">
        <path d="M7 10h10" />
        <path d="M7 14h10" />
      </g>
    </svg>
  )
}

export default SquareEqualIcon
