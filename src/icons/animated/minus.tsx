import { type SVGProps } from 'react'

export interface MinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken away: the bar gets shorter from both ends in two even steps, waits, and runs back out to its full length.
const css = `
.la-minus:hover .la-minus__bar, .la-minus.la-on .la-minus__bar { animation: la-minus-bar 0.85s both; }
@keyframes la-minus-bar {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.65% { stroke-dasharray: 0.62 2; stroke-dashoffset: -0.19; animation-timing-function: linear; }
  27.06% { stroke-dasharray: 0.62 2; stroke-dashoffset: -0.19; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.71% { stroke-dasharray: 0.22 2; stroke-dashoffset: -0.39; animation-timing-function: linear; }
  58.82% { stroke-dasharray: 0.22 2; stroke-dashoffset: -0.39; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.47%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-minus .la-minus__bar { animation: none !important; } }
`

export function MinusIcon({ size = 24, animate, className, ...props }: MinusIconProps) {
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
      className={`la-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-minus__bar" pathLength={1} d="M5 12h14" />
    </svg>
  )
}

export default MinusIcon
