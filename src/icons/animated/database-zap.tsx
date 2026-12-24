import { type SVGProps, useId } from 'react'

export interface DatabaseZapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Supercharged: the bolt shoots up out of its corner and strikes back down, big and solid, through the open top; the
// whole drum flashes with light bursting round its rim, flickers, and stays lit, and the charge runs down out of it
// as the bolt goes back to its corner.
const css = `
.la-database-zap { overflow: visible; }
.la-database-zap__fx-big { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-database-zap__fx-level { opacity: 0; }
.la-database-zap__fx-burst { opacity: 0; transform-box: view-box; transform-origin: 12px 8px; }
.la-database-zap:hover .la-database-zap__bolt, .la-database-zap.la-on .la-database-zap__bolt { animation: la-database-zap-bolt 1.15s both; }
.la-database-zap:hover .la-database-zap__fx-big, .la-database-zap.la-on .la-database-zap__fx-big { animation: la-database-zap-big 1.15s both; }
.la-database-zap:hover .la-database-zap__stack, .la-database-zap.la-on .la-database-zap__stack { animation: la-database-zap-stack 1.15s both; }
.la-database-zap:hover .la-database-zap__fx-level, .la-database-zap.la-on .la-database-zap__fx-level { animation: la-database-zap-level 1.15s both; }
.la-database-zap:hover .la-database-zap__mid, .la-database-zap.la-on .la-database-zap__mid { animation: la-database-zap-mid 1.15s both; }
.la-database-zap:hover .la-database-zap__fx-burst, .la-database-zap.la-on .la-database-zap__fx-burst { animation: la-database-zap-burst 1.15s both; }
@keyframes la-database-zap-bolt {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  6% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { opacity: 1; transform: translate(1px, -14px); animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; transform: translate(1px, -14px); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-database-zap-big {
  0% { opacity: 0; transform: translate(12px, -12px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translate(12px, -12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { opacity: 1; transform: translate(12px, 19px); animation-timing-function: steps(1, end); }
  33.1% { opacity: 0; transform: translate(12px, 19px); }
  100% { opacity: 0; transform: translate(12px, 19px); }
}
@keyframes la-database-zap-stack {
  0% { transform: none; animation-timing-function: steps(1, end); }
  32% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-zap-level {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  94.1% { opacity: 0; transform: translateY(14px); }
  100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-database-zap-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; animation-timing-function: steps(1, end); }
  46% { opacity: 0; animation-timing-function: steps(1, end); }
  81% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-database-zap-burst {
  0% { opacity: 0; transform: scale(0.86); animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: scale(0.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  62% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-database-zap .la-database-zap__bolt, .la-database-zap .la-database-zap__fx-big, .la-database-zap .la-database-zap__stack, .la-database-zap .la-database-zap__fx-level, .la-database-zap .la-database-zap__mid, .la-database-zap .la-database-zap__fx-burst { animation: none !important; } }
`

export function DatabaseZapIcon({ size = 24, animate, className, ...props }: DatabaseZapIconProps) {
  const id = `la-database-zap-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M3 12a9 3 0 0 0 18 0" stroke="#000" />
          <path d="m21 12-3 5h4l-3 5" stroke="#000" strokeWidth={6} />
        </mask>
        <clipPath id={`${id}-body`}><path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" /></clipPath>
        <clipPath id={`${id}-mouth`}><path d="M-12-24H36V5H21a9 3 0 0 1-18 0H-12z" /></clipPath>
      </defs>
      <g className="la-database-zap__stack">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 12 2.84" />
        <path d="M21 5v3" />
        <path className="la-database-zap__mid" d="M3 12a9 3 0 0 0 11.59 2.87" />
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-body)`}>
            <path className="la-database-zap__fx-level" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V36H3z" />
          </g>
        </g>
      </g>
      <g clipPath={`url(#${id}-mouth)`}>
        <path className="la-database-zap__fx-big" fill="currentColor" d="M2-7-4 1H0L-2 7 4-1H0z" />
      </g>
      <path className="la-database-zap__fx-burst" d="M12-2v-3M4-.8 2.2-3.4M20-.8l1.8-2.6M-1.6 4.6l-3-1M25.6 4.6l3-1" />
      <path className="la-database-zap__bolt" d="m21 12-3 5h4l-3 5" />
    </svg>
  )
}

export default DatabaseZapIcon
