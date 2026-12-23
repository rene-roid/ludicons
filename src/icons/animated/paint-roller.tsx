import type { SVGProps } from 'react'

export interface PaintRollerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolls a wall: the roller is run up to the top, then pulled down in one long stroke with a solid band of paint left
// above it, holds, and is rolled back up over the band to its place.
const css = `
.la-paint-roller .la-paint-roller__tool { transform-box: view-box; transform-origin: 10px 2px; }
.la-paint-roller .la-paint-roller__fx-paint { opacity: 0; transform-box: view-box; transform-origin: 11px 1px; }
.la-paint-roller:hover .la-paint-roller__tool, .la-paint-roller.la-on .la-paint-roller__tool { animation: la-paint-roller-roll 1.2s both; }
.la-paint-roller:hover .la-paint-roller__fx-paint, .la-paint-roller.la-on .la-paint-roller__fx-paint { animation: la-paint-roller-paint 1.2s both; }
@keyframes la-paint-roller-roll {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16%, 20% { transform: translate(1px, 0px) rotate(0deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  48%, 60% { transform: translate(1px, 5.6px) rotate(0deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80% { transform: translate(1px, 0px) rotate(0deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-paint-roller-paint {
  0%, 20% { opacity: 0; transform: scaleY(0); }
  20.1% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  48%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-paint-roller .la-paint-roller__tool, .la-paint-roller .la-paint-roller__fx-paint { animation: none !important; } }
`

export function PaintRollerIcon({ size = 24, animate, className, ...props }: PaintRollerIconProps) {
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
      className={`la-paint-roller${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-paint-roller__fx-paint" x="4" y="1" width="14" height="5.7" fill="currentColor" stroke="none" />
      <g className="la-paint-roller__tool">
        <rect width="16" height="6" x="2" y="2" rx="2" />
        <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect width="4" height="6" x="8" y="16" rx="1" />
      </g>
    </svg>
  )
}

export default PaintRollerIcon
