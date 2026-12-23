import type { SVGProps } from 'react'

export interface ZoomOutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming out: the magnifier leans in close with the minus filling the glass, then is pulled far back and
// everything gets small, and it returns.
const css = `
.la-zoom-out .la-zoom-out__glass { transform-box: view-box; transform-origin: 21px 21px; }
.la-zoom-out .la-zoom-out__sign { transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-out:hover .la-zoom-out__glass, .la-zoom-out.la-on .la-zoom-out__glass { animation: la-zoom-out-zoom 1.05s both; }
.la-zoom-out:hover .la-zoom-out__sign, .la-zoom-out.la-on .la-zoom-out__sign { animation: la-zoom-out-sign 1.05s both; }
@keyframes la-zoom-out-zoom {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 23% { transform: scale(1.09); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 60% { transform: scale(.62); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-zoom-out-sign {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 23% { transform: scale(1.5); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 60% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zoom-out .la-zoom-out__glass, .la-zoom-out .la-zoom-out__sign { animation: none !important; } }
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
        <g className="la-zoom-out__sign">
          <line x1="8" x2="14" y1="11" y2="11" />
        </g>
      </g>
    </svg>
  )
}

export default ZoomOutIcon
