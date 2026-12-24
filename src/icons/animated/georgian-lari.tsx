import { type SVGProps } from 'react'

export interface GeorgianLariIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by hand: the curve runs back over the two bars, and is written again in one stroke up from the left, over
// the two bars and down on the other side.
const css = `
.la-georgian-lari:hover .la-georgian-lari__curve, .la-georgian-lari.la-on .la-georgian-lari__curve { animation: la-georgian-lari-curve 0.9s both; }
@keyframes la-georgian-lari-curve {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  31.11%, 34.44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  92.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-georgian-lari .la-georgian-lari__curve { animation: none !important; } }
`

export function GeorgianLariIcon({ size = 24, animate, className, ...props }: GeorgianLariIconProps) {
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
      className={`la-georgian-lari${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 10V3" />
      <path d="M14 10V3" />
      <path className="la-georgian-lari__curve" pathLength={1} d="M19 13a7 7 0 1 0-7 7" />
      <path d="M5 20h14" />
    </svg>
  )
}

export default GeorgianLariIcon
