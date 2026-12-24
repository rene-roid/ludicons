import type { SVGProps } from 'react'

export interface ZoomInIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming in: the lens comes closer and the plus in it is magnified, big and bold; held for a moment, then it moves
// back.
const css = `
.la-zoom-in .la-zoom-in__lens { transform-box: view-box; transform-origin: 12px 12px; }
.la-zoom-in .la-zoom-in__sign { transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-in:hover .la-zoom-in__lens, .la-zoom-in.la-on .la-zoom-in__lens { animation: la-zoom-in-lens 0.85s both; }
.la-zoom-in:hover .la-zoom-in__sign, .la-zoom-in.la-on .la-zoom-in__sign { animation: la-zoom-in-sign 0.85s both; }
@keyframes la-zoom-in-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.12% { transform: scale(0.95); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40%, 61.18% { transform: scale(1.14); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.65%, 100% { transform: none; }
}
@keyframes la-zoom-in-sign {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.12% { transform: scale(0.9); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40%, 61.18% { transform: scale(1.55); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zoom-in .la-zoom-in__lens, .la-zoom-in .la-zoom-in__sign { animation: none !important; } }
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
      <g className="la-zoom-in__lens">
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
