import type { SVGProps } from 'react'

export interface RainbowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Across the sky: the bands run off behind the horizon on the right one after another, and a fresh one rises on the left right behind each.
const css = `
.la-rainbow:hover .la-rainbow__outer, .la-rainbow.la-on .la-rainbow__outer { animation: la-rainbow-outer 0.95s both; }
.la-rainbow:hover .la-rainbow__middle, .la-rainbow.la-on .la-rainbow__middle { animation: la-rainbow-middle 0.95s both; }
.la-rainbow:hover .la-rainbow__inner, .la-rainbow.la-on .la-rainbow__inner { animation: la-rainbow-inner 0.95s both; }
@keyframes la-rainbow-outer {
  0% { stroke-dasharray: 1.05 .8; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.84% { stroke-dasharray: 1.05 .8; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  96.84%, 100% { stroke-dasharray: 1.05 .8; stroke-dashoffset: 1.85; }
}
@keyframes la-rainbow-middle {
  0% { stroke-dasharray: 1.05 .8; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  8.42% { stroke-dasharray: 1.05 .8; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  86.32%, 100% { stroke-dasharray: 1.05 .8; stroke-dashoffset: -1.85; }
}
@keyframes la-rainbow-inner {
  0% { stroke-dasharray: 1.05 .8; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.11% { stroke-dasharray: 1.05 .8; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  75.79%, 100% { stroke-dasharray: 1.05 .8; stroke-dashoffset: -1.85; }
}
@media (prefers-reduced-motion: reduce) { .la-rainbow .la-rainbow__outer, .la-rainbow .la-rainbow__middle, .la-rainbow .la-rainbow__inner { animation: none !important; } }
`

export function RainbowIcon({ size = 24, animate, className, ...props }: RainbowIconProps) {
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
      className={`la-rainbow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-rainbow__outer" pathLength={1} d="M22 17a10 10 0 0 0-20 0" />
      <path className="la-rainbow__middle" pathLength={1} d="M6 17a6 6 0 0 1 12 0" />
      <path className="la-rainbow__inner" pathLength={1} d="M10 17a2 2 0 0 1 4 0" />
    </svg>
  )
}

export default RainbowIcon
