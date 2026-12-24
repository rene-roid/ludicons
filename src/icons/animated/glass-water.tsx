import { type SVGProps, useId } from 'react'

export interface GlassWaterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filled to the line: water wells up from the bottom of the glass, its surface rolling, until it meets the water
// line, stands there for a beat and drains away again; the line itself never moves.
const css = `
.la-glass-water .la-glass-water__fx-water { opacity: 0; }
.la-glass-water .la-glass-water__fx-roll { opacity: 0; }
.la-glass-water:hover .la-glass-water__fx-water, .la-glass-water.la-on .la-glass-water__fx-water { animation: la-glass-water-water 1s both; }
.la-glass-water:hover .la-glass-water__fx-roll, .la-glass-water.la-on .la-glass-water__fx-roll { animation: la-glass-water-roll 1s both; }
@keyframes la-glass-water-water {
  0% { transform: translateY(11px); opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  43%, 56% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  96%, 100% { transform: translateY(12px); opacity: 1; }
}
@keyframes la-glass-water-roll {
  0% { transform: translateX(12px); opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  43%, 56% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  96%, 100% { transform: translateX(-12px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-glass-water .la-glass-water__fx-water, .la-glass-water .la-glass-water__fx-roll { animation: none !important; } }
`

export function GlassWaterIcon({ size = 24, animate, className, ...props }: GlassWaterIconProps) {
  const id = `la-glass-water-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-glass-water${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" /></clipPath>
      </defs>
      <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
      <path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />
      <g clipPath={`url(#${id}-glass)`}>
        <g className="la-glass-water__fx-water">
          <path className="la-glass-water__fx-roll" fill="currentColor" stroke="none" d="M-12 12a5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0a5 5 0 0 1 6 0 5 5 0 0 0 6 0V34H-12z" />
        </g>
      </g>
    </svg>
  )
}

export default GlassWaterIcon
