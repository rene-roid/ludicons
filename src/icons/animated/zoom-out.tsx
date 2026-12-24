import type { SVGProps } from 'react'

export interface ZoomOutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming out: the lens draws back into the distance and gets small, minus and all; held for a moment, then it comes
// back.
const css = `
.la-zoom-out .la-zoom-out__lens { transform-box: view-box; transform-origin: 12px 12px; }
.la-zoom-out:hover .la-zoom-out__lens, .la-zoom-out.la-on .la-zoom-out__lens { animation: la-zoom-out-lens 0.85s both; }
@keyframes la-zoom-out-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.12% { transform: scale(1.06); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.35%, 61.18% { transform: scale(0.62); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zoom-out .la-zoom-out__lens { animation: none !important; } }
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
      <g className="la-zoom-out__lens">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" x2="16.65" y1="21" y2="16.65" />
        <line x1="8" x2="14" y1="11" y2="11" />
      </g>
    </svg>
  )
}

export default ZoomOutIcon
