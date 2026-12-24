import { type SVGProps, useId } from 'react'

export interface DatabaseCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick draws its long arm back and flicks it out, and the disks light up solid from the bottom to the
// top.
const css = `
.la-database-check__fx-level { opacity: 0; }
.la-database-check:hover .la-database-check__mid, .la-database-check.la-on .la-database-check__mid { animation: la-database-check-mid 1.05s both; }
.la-database-check:hover .la-database-check__fx-level, .la-database-check.la-on .la-database-check__fx-level { animation: la-database-check-level 1.05s both; }
.la-database-check:hover .la-database-check__check, .la-database-check.la-on .la-database-check__check { animation: la-database-check-check 1.05s both; }
@keyframes la-database-check-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  80.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-database-check-level {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: translateY(7px); }
  43% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { opacity: 1; transform: none; }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  94.1% { opacity: 0; transform: translateY(14px); }
  100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-database-check-check {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  18%, 22% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .42; transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; transform: none; }
  100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-database-check .la-database-check__mid, .la-database-check .la-database-check__fx-level, .la-database-check .la-database-check__check { animation: none !important; } }
`

export function DatabaseCheckIcon({ size = 24, animate, className, ...props }: DatabaseCheckIconProps) {
  const id = `la-database-check-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M3 12a9 3 0 0 0 18 0" stroke="#000" />
          <path d="m16 19 2 2 4-4" stroke="#000" strokeWidth={6} />
        </mask>
        <clipPath id={`${id}-body`}><path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" /></clipPath>
      </defs>
      <path d="M21 13.127V5" />
      <path className="la-database-check__mid" d="M3 12a9 3 0 0 0 18 0" />
      <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <g mask={`url(#${id}-cut)`}>
        <g clipPath={`url(#${id}-body)`}>
          <path className="la-database-check__fx-level" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V36H3z" />
        </g>
      </g>
      <path className="la-database-check__check" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default DatabaseCheckIcon
