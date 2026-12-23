import type { SVGProps } from 'react'

export interface StrokeWidthIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two heavy strokes thin down to hairlines like the first one; then the weight goes up bar by bar: the second
// swells to medium, the third to full.
const css = `
.la-stroke-width:hover .la-stroke-width__mid, .la-stroke-width.la-on .la-stroke-width__mid { animation: la-stroke-width-mid 1.1s both; }
.la-stroke-width:hover .la-stroke-width__thick, .la-stroke-width.la-on .la-stroke-width__thick { animation: la-stroke-width-thick 1.1s both; }
@keyframes la-stroke-width-mid {
  0%, 6% { y: 7px; height: 4px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 40% { y: 8.99px; height: .01px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { y: 7px; height: 4px; }
}
@keyframes la-stroke-width-thick {
  0% { y: 15px; height: 6px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 58% { y: 18px; height: .01px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { y: 15px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-stroke-width .la-stroke-width__mid, .la-stroke-width .la-stroke-width__thick { animation: none !important; } }
`

export function StrokeWidthIcon({ size = 24, animate, className, ...props }: StrokeWidthIconProps) {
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
      className={`la-stroke-width${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3.25 3h17.5" />
      <rect className="la-stroke-width__mid" x="3" y="7" width="18" height="4" rx="1" />
      <rect className="la-stroke-width__thick" x="3" y="15" width="18" height="6" rx="1" />
    </svg>
  )
}

export default StrokeWidthIcon
