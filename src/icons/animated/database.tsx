import { type SVGProps, useId } from 'react'

export interface DatabaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Data is written: a 1 drops in through the open top and the lower disk turns solid, a 0 drops in and the upper disk
// turns solid; the full drum is read out again and drains.
const css = `
.la-database { overflow: visible; }
.la-database__fx-one, .la-database__fx-zero { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-database__fx-level { opacity: 0; }
.la-database:hover .la-database__stack, .la-database.la-on .la-database__stack { animation: la-database-stack 1.15s both; }
.la-database:hover .la-database__fx-one, .la-database.la-on .la-database__fx-one { animation: la-database-one 1.15s both; }
.la-database:hover .la-database__fx-zero, .la-database.la-on .la-database__fx-zero { animation: la-database-zero 1.15s both; }
.la-database:hover .la-database__fx-level, .la-database.la-on .la-database__fx-level { animation: la-database-level 1.15s both; }
.la-database:hover .la-database__mid, .la-database.la-on .la-database__mid { animation: la-database-mid 1.15s both; }
@keyframes la-database-stack {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: none; animation-timing-function: steps(1, end); }
  42% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-database-one {
  0% { opacity: 0; transform: translate(12px, -9px) scale(0.7); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translate(12px, -9px) scale(0.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translate(12px, 14px) scale(1.3); animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; transform: translate(12px, 14px) scale(1.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 14px) scale(1.3); }
}
@keyframes la-database-zero {
  0% { opacity: 0; transform: translate(12px, -9px) scale(0.7); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: translate(12px, -9px) scale(0.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { opacity: 1; transform: translate(12px, 14px) scale(1.3); animation-timing-function: steps(1, end); }
  45.1% { opacity: 0; transform: translate(12px, 14px) scale(1.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 14px) scale(1.3); }
}
@keyframes la-database-level {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: translateY(7px); }
  42% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; transform: none; }
  70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  92.1% { opacity: 0; transform: translateY(14px); }
  100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-database-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43% { opacity: 0; animation-timing-function: steps(1, end); }
  78.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-database .la-database__stack, .la-database .la-database__fx-one, .la-database .la-database__fx-zero, .la-database .la-database__fx-level, .la-database .la-database__mid { animation: none !important; } }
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
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M3 12a9 3 0 0 0 18 0" stroke="#000" />
        </mask>
        <clipPath id={`${id}-body`}><path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" /></clipPath>
        <clipPath id={`${id}-mouth`}><path d="M-12-24H36V5H21a9 3 0 0 1-18 0H-12z" /></clipPath>
      </defs>
      <g className="la-database__stack">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path className="la-database__mid" d="M3 12a9 3 0 0 0 18 0" />
      <g mask={`url(#${id}-cut)`}>
        <g clipPath={`url(#${id}-body)`}>
          <path className="la-database__fx-level" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V36H3z" />
        </g>
      </g>
      </g>
      <g clipPath={`url(#${id}-mouth)`}>
        <path className="la-database__fx-one" d="M-1.7-1.7L.2-3V3" />
        <path className="la-database__fx-zero" d="M-1.8-1.2a1.8 1.8 0 0 1 3.6 0v2.4a1.8 1.8 0 0 1-3.6 0z" />
      </g>
    </svg>
  )
}

export default DatabaseIcon
