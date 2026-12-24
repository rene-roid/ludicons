import { type SVGProps, useId } from 'react'

export interface DatabaseArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent up: the arrow shoots into the drum from below, the disks turn solid one above the other, and it bursts out of
// the open top taking the data with it; the next one rises into the corner.
const css = `
.la-database-arrow-up { overflow: visible; }
.la-database-arrow-up__arrow { transform-box: view-box; transform-origin: 19px 19px; }
.la-database-arrow-up__fx-big { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-database-arrow-up__fx-slug { opacity: 0; }
.la-database-arrow-up:hover .la-database-arrow-up__stack, .la-database-arrow-up.la-on .la-database-arrow-up__stack { animation: la-database-arrow-up-stack 1.15s both; }
.la-database-arrow-up:hover .la-database-arrow-up__mid, .la-database-arrow-up.la-on .la-database-arrow-up__mid { animation: la-database-arrow-up-mid 1.15s both; }
.la-database-arrow-up:hover .la-database-arrow-up__fx-slug, .la-database-arrow-up.la-on .la-database-arrow-up__fx-slug { animation: la-database-arrow-up-slug 1.15s both; }
.la-database-arrow-up:hover .la-database-arrow-up__arrow, .la-database-arrow-up.la-on .la-database-arrow-up__arrow { animation: la-database-arrow-up-arrow 1.15s both; }
.la-database-arrow-up:hover .la-database-arrow-up__fx-big, .la-database-arrow-up.la-on .la-database-arrow-up__fx-big { animation: la-database-arrow-up-big 1.15s both; }
@keyframes la-database-arrow-up-stack {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-arrow-up-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29% { opacity: 0; animation-timing-function: steps(1, end); }
  52.2% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-database-arrow-up-slug {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: translateY(7px); }
  29% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: none; }
  44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  64.1% { opacity: 0; transform: translateY(-14px); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@keyframes la-database-arrow-up-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { opacity: 1; transform: translate(-2px, -5px) scale(0.45); animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; transform: translate(-2px, -5px) scale(0.45); animation-timing-function: steps(1, end); }
  66% { opacity: 1; transform: translate(0px, 7px) scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-database-arrow-up-big {
  0% { opacity: 0; transform: translate(12px, 14px) scale(1.2); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translate(12px, 14px) scale(1.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; transform: translate(12px, -3px) scale(1.2); }
  62% { opacity: 1; transform: translate(12px, -4px) scale(1.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { opacity: 1; transform: translate(12px, -12px) scale(0.6); animation-timing-function: steps(1, end); }
  72.1% { opacity: 0; transform: translate(12px, -12px) scale(0.6); }
  100% { opacity: 0; transform: translate(12px, -12px) scale(0.6); }
}
@media (prefers-reduced-motion: reduce) { .la-database-arrow-up .la-database-arrow-up__stack, .la-database-arrow-up .la-database-arrow-up__mid, .la-database-arrow-up .la-database-arrow-up__fx-slug, .la-database-arrow-up .la-database-arrow-up__arrow, .la-database-arrow-up .la-database-arrow-up__fx-big { animation: none !important; } }
`

export function DatabaseArrowUpIcon({ size = 24, animate, className, ...props }: DatabaseArrowUpIconProps) {
  const id = `la-database-arrow-up-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
      <g className="la-database-arrow-up__stack">
        <path d="M21 12.536V5" />
        <path className="la-database-arrow-up__mid" d="M3 12a9 3 0 0 0 11.457 2.886" />
        <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
        <ellipse cx="12" cy="5" rx="9" ry="3" />
      <g mask={`url(#${id}-cut)`}>
        <g clipPath={`url(#${id}-body)`}>
          <path className="la-database-arrow-up__fx-slug" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V19a9 3 0 0 1-18 0z" />
        </g>
      </g>
      </g>
      <g clipPath={`url(#${id}-mouth)`}>
        <path className="la-database-arrow-up__fx-big" d="M0 4V-4M-4 0 0-4 4 0" />
      </g>
      <g className="la-database-arrow-up__arrow">
        <path d="M19 22v-6" />
        <path d="m22 19-3-3-3 3" />
      </g>
    </svg>
  )
}

export default DatabaseArrowUpIcon
