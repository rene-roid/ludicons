import type { SVGProps } from 'react'

export interface ZoomOutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Further away: the minus stretches wide across the glass, then the magnifier falls back into the distance and comes
// home at its own size.
const css = `
.la-zoom-out .la-zoom-out__glass { transform-box: view-box; transform-origin: 12px 12px; }
.la-zoom-out .la-zoom-out__mark { transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-out:hover .la-zoom-out__glass, .la-zoom-out.la-on .la-zoom-out__glass { animation: la-zoom-out-glass 0.85s both; }
.la-zoom-out:hover .la-zoom-out__mark, .la-zoom-out.la-on .la-zoom-out__mark { animation: la-zoom-out-mark 0.85s both; }
@keyframes la-zoom-out-glass {
  0%, 28% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 66% { transform: scale(.55); stroke-width: 2.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-zoom-out-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  22%, 30% { transform: scale(1.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 66% { transform: scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zoom-out .la-zoom-out__glass, .la-zoom-out .la-zoom-out__mark { animation: none !important; } }
`

export function ZoomOutIcon({ size = 24, animate, className, ...props }: ZoomOutIconProps) {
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
      className={`la-zoom-out${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zoom-out__glass">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" x2="16.65" y1="21" y2="16.65" />
        <g className="la-zoom-out__mark">
          <line x1="8" x2="14" y1="11" y2="11" />
        </g>
      </g>
    </svg>
  )
}

export default ZoomOutIcon
