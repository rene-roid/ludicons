// Template for src/icons/animated/<name>.tsx — replace NAME (kebab lucide name), Pascal (PascalCase),
// the parts, keyframes and body. Keep the structure exactly; `bun run check` enforces it.
import type { SVGProps } from 'react'

export interface PascalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-NAME .la-NAME__part { transform-box: fill-box; transform-origin: center; }
.la-NAME:hover .la-NAME__part, .la-NAME.la-on .la-NAME__part { animation: la-NAME-motion .6s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-NAME-motion {
  from { transform: translateY(6px); }
  to   { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-NAME .la-NAME__part { animation: none !important; } }
`

export function PascalIcon({ size = 24, animate, className, ...props }: PascalIconProps) {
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
      className={`la-NAME${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      {/* original Lucide shapes, unchanged; group/ordered/classed as the animation needs */}
      <g className="la-NAME__part">
        <path d="..." />
      </g>
    </svg>
  )
}

export default PascalIcon
