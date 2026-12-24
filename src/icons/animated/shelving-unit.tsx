import { type SVGProps, useId } from 'react'

export interface ShelvingUnitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Restocking: the box on each shelf is pushed off at one side by a row of new ones coming in from the other, the
// upper shelf first and the lower one the other way round, and the last box stops just where the first one stood.
const css = `
.la-shelving-unit .la-shelving-unit__fx-more { opacity: 0; }
.la-shelving-unit:hover .la-shelving-unit__upper, .la-shelving-unit.la-on .la-shelving-unit__upper { animation: la-shelving-unit-upper 1.05s both; }
.la-shelving-unit:hover .la-shelving-unit__lower, .la-shelving-unit.la-on .la-shelving-unit__lower { animation: la-shelving-unit-lower 1.05s both; }
.la-shelving-unit:hover .la-shelving-unit__fx-more, .la-shelving-unit.la-on .la-shelving-unit__fx-more { animation: la-shelving-unit-fx-more 1.05s both; }
@keyframes la-shelving-unit-upper {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  83.81% { transform: translate(22px, 0px); animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: none; }
}
@keyframes la-shelving-unit-lower {
  0%, 13.33% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  96.67% { transform: translate(-22px, 0px); animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: none; }
}
@keyframes la-shelving-unit-fx-more {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shelving-unit .la-shelving-unit__upper, .la-shelving-unit .la-shelving-unit__lower, .la-shelving-unit .la-shelving-unit__fx-more { animation: none !important; } }
`

export function ShelvingUnitIcon({ size = 24, animate, className, ...props }: ShelvingUnitIconProps) {
  const id = `la-shelving-unit-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shelving-unit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shelf`}>
          <rect x="5" width="14" height="24" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-shelf)`}>
        <g className="la-shelving-unit__upper">
          <path d="M12 12V9a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
          <path className="la-shelving-unit__fx-more" d="M3 12V9a1 1 0 0 0-1-1H0a1 1 0 0 0-1 1v3M-10 12V9a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
        </g>
        <g className="la-shelving-unit__lower">
          <path d="M16 20v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
          <path className="la-shelving-unit__fx-more" d="M25 20v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3M38 20v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
        </g>
      </g>
      <path d="M20 22V2" />
      <path d="M4 12h16" />
      <path d="M4 20h16" />
      <path d="M4 2v20" />
      <path d="M4 4h16" />
    </svg>
  )
}

export default ShelvingUnitIcon
