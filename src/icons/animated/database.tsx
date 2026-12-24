import { useId } from 'react'
import type { SVGProps } from 'react'

export interface DatabaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Data is written: ink fills the drum from the bottom, one disk and then the other, is held there, and is read out
// again.
const css = `
.la-database .la-database__fx-level { opacity: 0; }
.la-database:hover .la-database__fx-level, .la-database.la-on .la-database__fx-level { animation: la-database-fx-level 1s both; }
@keyframes la-database-fx-level {
  0%, 4% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 29% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 14px); }
}
@media (prefers-reduced-motion: reduce) { .la-database .la-database__fx-level { animation: none !important; } }
`

export function DatabaseIcon({ size = 24, animate, className, ...props }: DatabaseIconProps) {
  const id = `la-database-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M3 12a9 3 0 0 0 18 0" stroke="#000" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-database__fx-level" fill="#000" stroke="none" d="M3 5a9 3 0 0 0 18 0V36H3z" />
        </mask>
        <clipPath id={`${id}-body`}>
          <path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" />
        </clipPath>
      </defs>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M3 12a9 3 0 0 0 18 0" />
      </g>
      <g mask={`url(#${id}-cut)`}>
        <g clipPath={`url(#${id}-body)`}>
          <path className="la-database__fx-level" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V36H3z" />
        </g>
      </g>
    </svg>
  )
}

export default DatabaseIcon
