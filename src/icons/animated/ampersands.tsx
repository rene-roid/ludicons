import type { SVGProps } from 'react'

export interface AmpersandsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Penned one after the other: a break runs along the line of the first ampersand and then the second, as if each were
// being written over again.
const css = `
.la-ampersands:hover .la-ampersands__one, .la-ampersands.la-on .la-ampersands__one { animation: la-ampersands-write .75s both; }
.la-ampersands:hover .la-ampersands__two, .la-ampersands.la-on .la-ampersands__two { animation: la-ampersands-write .75s .25s both; }
@keyframes la-ampersands-write {
  0% { stroke-dasharray: 1.05 .7; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  100% { stroke-dasharray: 1.05 .7; stroke-dashoffset: -1.75; }
}
@media (prefers-reduced-motion: reduce) { .la-ampersands .la-ampersands__one, .la-ampersands .la-ampersands__two { animation: none !important; } }
`

export function AmpersandsIcon({ size = 24, animate, className, ...props }: AmpersandsIconProps) {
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
      className={`la-ampersands${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ampersands__one" pathLength={1} d="M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
      <path className="la-ampersands__two" pathLength={1} d="M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
    </svg>
  )
}

export default AmpersandsIcon
