import type { SVGProps } from 'react'

export interface UnderlineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The U stamps its own underline: it hops up while the line gathers under it, slams down on it, and the line is squeezed
// out to both sides.
const css = `
.la-underline:hover .la-underline__u, .la-underline.la-on .la-underline__u { animation: la-underline-u 1s both; }
.la-underline:hover .la-underline__line, .la-underline.la-on .la-underline__line { animation: la-underline-line 1s both; }
@keyframes la-underline-u {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 38% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 64% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-underline-line {
  0% { transform: none; stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 47% { transform: none; stroke-dasharray: .16 3; stroke-dashoffset: -.42; animation-timing-function: linear; }
  50% { transform: translateY(1.2px); stroke-dasharray: .3 3; stroke-dashoffset: -.35; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translateY(1.2px); stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 100% { transform: none; stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-underline .la-underline__u, .la-underline .la-underline__line { animation: none !important; } }
`

export function UnderlineIcon({ size = 24, animate, className, ...props }: UnderlineIconProps) {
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
      className={`la-underline${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-underline__u" d="M6 4v6a6 6 0 0 0 12 0V4" />
      <line className="la-underline__line" pathLength={1} x1="4" x2="20" y1="20" y2="20" />
    </svg>
  )
}

export default UnderlineIcon
