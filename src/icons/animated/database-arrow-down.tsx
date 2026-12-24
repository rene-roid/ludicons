import { type SVGProps, useId } from 'react'

export interface DatabaseArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the arrow dives out of its corner, falls back in through the open top, each disk turns solid as it passes,
// and it comes out at the bottom again with the data behind it.
const css = `
.la-database-arrow-down { overflow: visible; }
.la-database-arrow-down__arrow { transform-box: view-box; transform-origin: 19px 19px; }
.la-database-arrow-down__fx-big { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-database-arrow-down__fx-slug { opacity: 0; }
.la-database-arrow-down:hover .la-database-arrow-down__stack, .la-database-arrow-down.la-on .la-database-arrow-down__stack { animation: la-database-arrow-down-stack 1.15s both; }
.la-database-arrow-down:hover .la-database-arrow-down__mid, .la-database-arrow-down.la-on .la-database-arrow-down__mid { animation: la-database-arrow-down-mid 1.15s both; }
.la-database-arrow-down:hover .la-database-arrow-down__fx-slug, .la-database-arrow-down.la-on .la-database-arrow-down__fx-slug { animation: la-database-arrow-down-slug 1.15s both; }
.la-database-arrow-down:hover .la-database-arrow-down__arrow, .la-database-arrow-down.la-on .la-database-arrow-down__arrow { animation: la-database-arrow-down-arrow 1.15s both; }
.la-database-arrow-down:hover .la-database-arrow-down__fx-big, .la-database-arrow-down.la-on .la-database-arrow-down__fx-big { animation: la-database-arrow-down-big 1.15s both; }
@keyframes la-database-arrow-down-stack {
  0% { transform: none; animation-timing-function: steps(1, end); }
  33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-arrow-down-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  74.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-database-arrow-down-slug {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; transform: translateY(-7px); }
  45% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { opacity: 1; transform: none; }
  66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  88.1% { opacity: 0; transform: translateY(14px); }
  100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-database-arrow-down-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7% { opacity: 1; transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translate(0px, 8px) scale(0.7); animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; transform: translate(0px, 8px) scale(0.7); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: translate(0px, -3.5px) scale(0.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-database-arrow-down-big {
  0% { opacity: 0; transform: translate(12px, -9px) scale(0.6); animation-timing-function: steps(1, end); }
  18% { opacity: 1; transform: translate(12px, -9px) scale(0.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: translate(12px, 16px) scale(1.4); animation-timing-function: steps(1, end); }
  36.1% { opacity: 0; transform: translate(12px, 15px) scale(1.2); }
  100% { opacity: 0; transform: translate(12px, 15px) scale(1.2); }
}
@media (prefers-reduced-motion: reduce) { .la-database-arrow-down .la-database-arrow-down__stack, .la-database-arrow-down .la-database-arrow-down__mid, .la-database-arrow-down .la-database-arrow-down__fx-slug, .la-database-arrow-down .la-database-arrow-down__arrow, .la-database-arrow-down .la-database-arrow-down__fx-big { animation: none !important; } }
`

export function DatabaseArrowDownIcon({ size = 24, animate, className, ...props }: DatabaseArrowDownIconProps) {
  const id = `la-database-arrow-down-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M3 12a9 3 0 0 0 18 0" stroke="#000" />
          <path d="M19 16v6M16 19h6" stroke="#000" strokeWidth={6} />
        </mask>
        <clipPath id={`${id}-body`}><path d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" /></clipPath>
        <clipPath id={`${id}-mouth`}><path d="M-12-24H36V5H21a9 3 0 0 1-18 0H-12z" /></clipPath>
      </defs>
      <g className="la-database-arrow-down__stack">
        <path d="M21 12.536V5" />
        <path className="la-database-arrow-down__mid" d="M3 12a9 3 0 0 0 12.182 2.806" />
        <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
        <ellipse cx="12" cy="5" rx="9" ry="3" />
      <g mask={`url(#${id}-cut)`}>
        <g clipPath={`url(#${id}-body)`}>
          <path className="la-database-arrow-down__fx-slug" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" />
        </g>
      </g>
      </g>
      <g clipPath={`url(#${id}-mouth)`}>
        <path className="la-database-arrow-down__fx-big" d="M0-4V4M-4 0 0 4 4 0" />
      </g>
      <g className="la-database-arrow-down__arrow">
        <path d="m16 19 3 3 3-3" />
        <path d="M19 16v6" />
      </g>
    </svg>
  )
}

export default DatabaseArrowDownIcon
