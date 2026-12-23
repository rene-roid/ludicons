import type { SVGProps } from 'react'

export interface ZoomInIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming in: the magnifier draws back a little, then is pushed right up close, and the plus is magnified until
// it fills the glass.
const css = `
.la-zoom-in .la-zoom-in__glass { transform-box: view-box; transform-origin: 21px 21px; }
.la-zoom-in .la-zoom-in__sign { transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-in:hover .la-zoom-in__glass, .la-zoom-in.la-on .la-zoom-in__glass { animation: la-zoom-in-zoom 1.05s both; }
.la-zoom-in:hover .la-zoom-in__sign, .la-zoom-in.la-on .la-zoom-in__sign { animation: la-zoom-in-sign 1.05s both; }
@keyframes la-zoom-in-zoom {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 24% { transform: scale(.78); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  44%, 60% { transform: scale(1.09); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-zoom-in-sign {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 24% { transform: scale(.8); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 60% { transform: scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zoom-in .la-zoom-in__glass, .la-zoom-in .la-zoom-in__sign { animation: none !important; } }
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
        <g className="la-zoom-in__sign">
          <line x1="11" x2="11" y1="8" y2="14" />
          <line x1="8" x2="14" y1="11" y2="11" />
        </g>
      </g>
    </svg>
  )
}

export default ZoomInIcon
