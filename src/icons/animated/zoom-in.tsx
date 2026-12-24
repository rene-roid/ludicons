import type { SVGProps } from 'react'

export interface ZoomInIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Closer: the magnifier drops back into the distance, then comes right up to you and its plus with it, big and bold in
// the glass, before it settles.
const css = `
.la-zoom-in .la-zoom-in__glass { transform-box: view-box; transform-origin: 12px 12px; }
.la-zoom-in .la-zoom-in__mark { transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-in:hover .la-zoom-in__glass, .la-zoom-in.la-on .la-zoom-in__glass { animation: la-zoom-in-glass 0.85s both; }
.la-zoom-in:hover .la-zoom-in__mark, .la-zoom-in.la-on .la-zoom-in__mark { animation: la-zoom-in-mark 0.85s both; }
@keyframes la-zoom-in-glass {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 36% { transform: scale(.55); stroke-width: 2.8; animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  68%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-zoom-in-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 36% { transform: scale(.85); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  64%, 74% { transform: scale(1.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zoom-in .la-zoom-in__glass, .la-zoom-in .la-zoom-in__mark { animation: none !important; } }
`

export function ZoomInIcon({ size = 24, animate, className, ...props }: ZoomInIconProps) {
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
      className={`la-zoom-in${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zoom-in__glass">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" x2="16.65" y1="21" y2="16.65" />
        <g className="la-zoom-in__mark">
          <line x1="11" x2="11" y1="8" y2="14" />
          <line x1="8" x2="14" y1="11" y2="11" />
        </g>
      </g>
    </svg>
  )
}

export default ZoomInIcon
