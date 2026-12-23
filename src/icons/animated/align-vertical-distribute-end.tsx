import type { SVGProps } from 'react'

export interface AlignVerticalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Riding the rails: each box slides along the line its end is pinned to, the big one one way and the small one the
// other, until they are as far apart as they get; they hold, then glide back level.
const css = `
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__a, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__a { animation: la-align-vertical-distribute-end-ride-a 1s both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__b, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__b { animation: la-align-vertical-distribute-end-ride-b 1s both; }
@keyframes la-align-vertical-distribute-end-ride-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26%, 38% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-end-ride-b {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  38%, 48% { transform: translateX(4.6px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-end .la-align-vertical-distribute-end__a, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__b { animation: none !important; } }
`

export function AlignVerticalDistributeEndIcon({ size = 24, animate, className, ...props }: AlignVerticalDistributeEndIconProps) {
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
      className={`la-align-vertical-distribute-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-distribute-end__a" width="14" height="6" x="5" y="14" rx="2" />
      <rect className="la-align-vertical-distribute-end__b" width="10" height="6" x="7" y="4" rx="2" />
      <path d="M2 20h20" />
      <path d="M2 10h20" />
    </svg>
  )
}

export default AlignVerticalDistributeEndIcon
