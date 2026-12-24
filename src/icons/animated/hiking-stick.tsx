import { type SVGProps } from 'react'

export interface HikingStickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the trail: the stick is lifted and planted, two steady strides, while the path ahead runs in under it from the
// right and on out of sight.
const css = `
.la-hiking-stick .la-hiking-stick__stick { transform-box: view-box; transform-origin: 17px 7px; }
.la-hiking-stick .la-hiking-stick__fx-ground { opacity: 0; }
.la-hiking-stick:hover .la-hiking-stick__stick, .la-hiking-stick.la-on .la-hiking-stick__stick { animation: la-hiking-stick-stick 1.08s both; }
.la-hiking-stick:hover .la-hiking-stick__fx-ground, .la-hiking-stick.la-on .la-hiking-stick__fx-ground { animation: la-hiking-stick-ground 1.08s both; }
@keyframes la-hiking-stick-stick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.74% { transform: translate(1.2px, -2px) rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.56%, 35.19% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.85% { transform: translate(1.2px, -2px) rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70.37%, 100% { transform: none; }
}
@keyframes la-hiking-stick-ground {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; opacity: 1; animation-timing-function: steps(1, end); }
  13.89% { stroke-dasharray: 1.05 3; stroke-dashoffset: .99; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67%, 57.41% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.74%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hiking-stick .la-hiking-stick__stick, .la-hiking-stick .la-hiking-stick__fx-ground { animation: none !important; } }
`

export function HikingStickIcon({ size = 24, animate, className, ...props }: HikingStickIconProps) {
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
      className={`la-hiking-stick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-hiking-stick__fx-ground" pathLength={1} d="M22 22H10" />
      <g className="la-hiking-stick__stick">
        <path d="M13.5 10.5 2 22" />
        <path d="M16.352 11.648a1.205 1.205 0 0 1-1.704 0l-2.296-2.296a1.205 1.205 0 0 1 0-1.704l.72-.72a2 2 0 0 1 1.022-.546l.599-.12a2 2 0 0 0 1.569-1.57l.12-.598a2 2 0 0 1 .546-1.022l.72-.72a1.205 1.205 0 0 1 1.704 0l2.296 2.296a1.205 1.205 0 0 1 0 1.704l-6.02 6.02a1 1 0 1 0 3 3l.201-.201A7.4 7.4 0 0 0 21 9.93V7" />
        <path d="m6 21-3-3" />
      </g>
    </svg>
  )
}

export default HikingStickIcon
