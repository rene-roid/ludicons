import { type SVGProps, useId } from 'react'

export interface DatabaseSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking inside: the magnifying glass flies up over the drum, and through it you can read the data on the disks, a
// 1, a 0, a 1, as it goes round them and back to its corner.
const css = `
.la-database-search__lens { transform-box: view-box; transform-origin: 18px 18px; }
.la-database-search__fx-data { opacity: 0; }
.la-database-search:hover .la-database-search__lens, .la-database-search.la-on .la-database-search__lens { animation: la-database-search-lens 1.3s both; }
.la-database-search:hover .la-database-search__glass, .la-database-search.la-on .la-database-search__glass { animation: la-database-search-glass 1.3s both; }
.la-database-search:hover .la-database-search__fx-data, .la-database-search.la-on .la-database-search__fx-data { animation: la-database-search-data 1.3s both; }
@keyframes la-database-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22% { transform: translate(-1.5px, -9px) scale(1.65); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  28% { transform: translate(-1.5px, -9px) scale(1.65); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  46% { transform: translate(-10.5px, -9px) scale(1.65); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  52% { transform: translate(-10.5px, -9px) scale(1.65); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  66% { transform: translate(-10.5px, -2.5px) scale(1.65); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  76% { transform: translate(-10.5px, -2.5px) scale(1.65); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-search-glass {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22% { stroke-width: 1.21; }
  76% { stroke-width: 1.21; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98% { stroke-width: 2; }
  100% { stroke-width: 2; }
}
@keyframes la-database-search-data {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-database-search .la-database-search__lens, .la-database-search .la-database-search__glass, .la-database-search .la-database-search__fx-data { animation: none !important; } }
`

export function DatabaseSearchIcon({ size = 24, animate, className, ...props }: DatabaseSearchIconProps) {
  const id = `la-database-search-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-database-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-database-search__lens" cx="18" cy="18" r="3" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-glass`}><circle className="la-database-search__lens" cx="18" cy="18" r="3" /></clipPath>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <path d="M21 11.693V5" />
        <path d="M3 12a9 3 0 0 0 8.697 2.998" />
        <path d="M3 5v14a9 3 0 0 0 9.28 2.999" />
        <ellipse cx="12" cy="5" rx="9" ry="3" />
      </g>
      <g clipPath={`url(#${id}-glass)`}>
        <g transform="translate(16.5 9)"><path className="la-database-search__fx-data" d="M-1.8-1.2a1.8 1.8 0 0 1 3.6 0v2.4a1.8 1.8 0 0 1-3.6 0z" /></g>
        <g transform="translate(12.4 9)"><path className="la-database-search__fx-data" d="M-1.7-1.7L.2-3V3" /></g>
        <g transform="translate(7.5 9)"><path className="la-database-search__fx-data" d="M-1.8-1.2a1.8 1.8 0 0 1 3.6 0v2.4a1.8 1.8 0 0 1-3.6 0z" /></g>
        <g transform="translate(7.8 16.5)"><path className="la-database-search__fx-data" d="M-1.7-1.7L.2-3V3" /></g>
      </g>
      <g className="la-database-search__lens">
        <g className="la-database-search__glass">
          <path d="m22 22-1.875-1.875" />
          <circle cx="18" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default DatabaseSearchIcon
