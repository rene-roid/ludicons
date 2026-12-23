import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Riding the rails: each box slides along the line its end is pinned to, the big one one way and the small one the
// other, until they are as far apart as they get; they hold, then glide back level.
const css = `
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__a, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__a { animation: la-align-horizontal-distribute-end-ride-a 1s both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__b, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__b { animation: la-align-horizontal-distribute-end-ride-b 1s both; }
@keyframes la-align-horizontal-distribute-end-ride-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26%, 38% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-end-ride-b {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  38%, 48% { transform: translateY(4.6px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__a, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__b { animation: none !important; } }
`

export function AlignHorizontalDistributeEndIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeEndIconProps) {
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
      className={`la-align-horizontal-distribute-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-distribute-end__a" width="6" height="14" x="4" y="5" rx="2" />
      <rect className="la-align-horizontal-distribute-end__b" width="6" height="10" x="14" y="7" rx="2" />
      <path d="M10 2v20" />
      <path d="M20 2v20" />
    </svg>
  )
}

export default AlignHorizontalDistributeEndIcon
