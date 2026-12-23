import type { SVGProps } from 'react'

export interface EqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weighed: the sign is a pair of scales. It tips right down to the left, then all the way over to the right, and comes level:
// equal.
const css = `
.la-equal .la-equal__beam { transform-box: view-box; transform-origin: 12px 12px; }
.la-equal:hover .la-equal__beam, .la-equal.la-on .la-equal__beam { animation: la-equal-beam 1.15s both; }
@keyframes la-equal-beam {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 32% { transform: rotate(-36deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 66% { transform: rotate(36deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-equal .la-equal__beam { animation: none !important; } }
`

export function EqualIcon({ size = 24, animate, className, ...props }: EqualIconProps) {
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
      className={`la-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-equal__beam">
        <line x1="5" x2="19" y1="9" y2="9" />
        <line x1="5" x2="19" y1="15" y2="15" />
      </g>
    </svg>
  )
}

export default EqualIcon
