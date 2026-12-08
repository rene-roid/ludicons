import type { SVGProps } from 'react'

export interface BuildingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights out, lights on: every window clicks off at once and the tower stands dark for a moment; then floor by
// floor from the ground up the lights flicker back on like strip lights (on, off, on), the top floor last.
const css = `
.la-building:hover .la-building__floor-1, .la-building.la-on .la-building__floor-1 { animation: la-building-floor-1 .95s steps(1, end) both; }
.la-building:hover .la-building__floor-2, .la-building.la-on .la-building__floor-2 { animation: la-building-floor-2 .95s steps(1, end) both; }
.la-building:hover .la-building__floor-3, .la-building.la-on .la-building__floor-3 { animation: la-building-floor-3 .95s steps(1, end) both; }
@keyframes la-building-floor-1 {
  0% { opacity: 1; }
  10% { opacity: 0; }
  34% { opacity: 1; }
  38% { opacity: 0; }
  44%, 100% { opacity: 1; }
}
@keyframes la-building-floor-2 {
  0% { opacity: 1; }
  10% { opacity: 0; }
  52% { opacity: 1; }
  56% { opacity: 0; }
  62%, 100% { opacity: 1; }
}
@keyframes la-building-floor-3 {
  0% { opacity: 1; }
  10% { opacity: 0; }
  70% { opacity: 1; }
  74% { opacity: 0; }
  80%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-building .la-building__floor-1, .la-building .la-building__floor-2, .la-building .la-building__floor-3 { animation: none !important; } }
`

export function BuildingIcon({ size = 24, animate, className, ...props }: BuildingIconProps) {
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
      className={`la-building${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      <g className="la-building__floor-1">
        <path d="M8 14h.01" />
        <path d="M12 14h.01" />
        <path d="M16 14h.01" />
      </g>
      <g className="la-building__floor-2">
        <path d="M8 10h.01" />
        <path d="M12 10h.01" />
        <path d="M16 10h.01" />
      </g>
      <g className="la-building__floor-3">
        <path d="M8 6h.01" />
        <path d="M12 6h.01" />
        <path d="M16 6h.01" />
      </g>
    </svg>
  )
}

export default BuildingIcon
