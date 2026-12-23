import type { SVGProps } from 'react'

export interface CircleEqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weighed: the sign is a pair of scales. It tips right down to the left, then all the way over to the right, and comes level:
// equal. The two bars swing as one beam about the middle of the ring, which holds still like the dial of the scales.
const css = `
.la-circle-equal .la-circle-equal__beam { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-equal:hover .la-circle-equal__beam, .la-circle-equal.la-on .la-circle-equal__beam { animation: la-circle-equal-weigh 1.15s both; }
@keyframes la-circle-equal-weigh {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 32% { transform: rotate(-32deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 66% { transform: rotate(32deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-equal .la-circle-equal__beam { animation: none !important; } }
`

export function CircleEqualIcon({ size = 24, animate, className, ...props }: CircleEqualIconProps) {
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
      className={`la-circle-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-equal__beam">
        <path d="M7 10h10" />
        <path d="M7 14h10" />
      </g>
    </svg>
  )
}

export default CircleEqualIcon
