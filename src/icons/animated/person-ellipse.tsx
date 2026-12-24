import type { SVGProps } from 'react'

export interface PersonEllipseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// You are here: the ring on the floor runs back round to the front and is gone, and a new one spreads out from the feet to take its place.
const css = `
.la-person-ellipse .la-person-ellipse__ring { transform-box: view-box; transform-origin: 12px 18px; }
.la-person-ellipse:hover .la-person-ellipse__ring, .la-person-ellipse.la-on .la-person-ellipse__ring { animation: la-person-ellipse-ring 0.95s both; }
@keyframes la-person-ellipse-ring {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  31.58% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.03 3; stroke-dashoffset: -0.485; animation-timing-function: steps(1, end); }
  31.68% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.74% { opacity: 1; transform: scale(0.2); stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .5, .6); }
  54.74% { opacity: 1; transform: scale(0.55); stroke-width: 2.91; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  94.74%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-person-ellipse .la-person-ellipse__ring { animation: none !important; } }
`

export function PersonEllipseIcon({ size = 24, animate, className, ...props }: PersonEllipseIconProps) {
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
      className={`la-person-ellipse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="3" r="1" fill="currentColor" />
      <path d="M12 7v5.077" />
      <path d="M8 11s1.932-4 4-4 4 4 4 4" />
      <path d="m14 18-.097-.679A13.6 13.6 0 0 0 12 12.077a13.6 13.6 0 0 0-1.903 5.244L10 18" />
      <path className="la-person-ellipse__ring" pathLength={1} d="M6.43 14.678C3.758 15.396 2 16.616 2 18c0 2.21 4.477 4 10 4s10-1.79 10-4c0-1.384-1.758-2.604-4.43-3.322" />
    </svg>
  )
}

export default PersonEllipseIcon
