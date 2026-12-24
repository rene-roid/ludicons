import { type SVGProps, useId } from 'react'

export interface DatabaseZapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charged up: the bolt draws back to its top and strikes down again; from the blow the charge climbs from the bottom
// until the drum is full, is held, and runs out again.
const css = `
.la-database-zap .la-database-zap__fx-level { opacity: 0; }
.la-database-zap:hover .la-database-zap__stack, .la-database-zap.la-on .la-database-zap__stack { animation: la-database-zap-stack 1.05s both; }
.la-database-zap:hover .la-database-zap__bolt, .la-database-zap.la-on .la-database-zap__bolt { animation: la-database-zap-bolt 1.05s both; }
.la-database-zap:hover .la-database-zap__fx-level, .la-database-zap.la-on .la-database-zap__fx-level { animation: la-database-zap-fx-level 1.05s both; }
@keyframes la-database-zap-stack {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  34% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-database-zap-bolt {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  17%, 21% { stroke-dasharray: 1.05 3; stroke-dashoffset: .72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-database-zap-fx-level {
  0% { opacity: 0; transform: translateY(17px); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: translateY(17px); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  50%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  95.74%, 100% { opacity: 0; transform: translateY(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-database-zap .la-database-zap__stack, .la-database-zap .la-database-zap__bolt, .la-database-zap .la-database-zap__fx-level { animation: none !important; } }
`

export function DatabaseZapIcon({ size = 24, animate, className, ...props }: DatabaseZapIconProps) {
  const id = `la-database-zap-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-database-zap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#fff" stroke="none" />
          <path d="M3 12a9 3 0 0 0 18 0" stroke="#000" />
          <path d="m21 12-3 5h4l-3 5" stroke="#000" strokeWidth={6} />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-database-zap__fx-level" fill="#000" stroke="none" d="M3 5a9 3 0 0 0 18 0V36H3z" />
        </mask>
        <clipPath id={`${id}-body`}><path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" /></clipPath>
      </defs>
      <g className="la-database-zap__stack">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 12 2.84" />
        <path d="M21 5v3" />
        <g mask={`url(#${id}-dry)`}>
          <path d="M3 12a9 3 0 0 0 11.59 2.87" />
        </g>
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-body)`}>
            <path className="la-database-zap__fx-level" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V36H3z" />
          </g>
        </g>
      </g>
      <path className="la-database-zap__bolt" pathLength={1} d="m21 12-3 5h4l-3 5" />
    </svg>
  )
}

export default DatabaseZapIcon
