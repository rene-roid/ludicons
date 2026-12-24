import { type SVGProps, useId } from 'react'

export interface DatabaseSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking inside: the magnifying glass flies up over the drum, and its glass, gone solid, picks out the data on the
// disks, a 0, a 1, a 0, as it goes round them and back to its corner.
// The digits are cut out of the ink in the glass, and the drum keeps clear of the lens.
const css = `
.la-database-search__lens { transform-box: view-box; transform-origin: 18px 18px; }
.la-database-search__fx-ink { transform-box: view-box; transform-origin: 18px 18px; transform: scale(0); }
.la-database-search:hover .la-database-search__lens, .la-database-search.la-on .la-database-search__lens { animation: la-database-search-lens 1.3s both; }
.la-database-search:hover .la-database-search__glass, .la-database-search.la-on .la-database-search__glass { animation: la-database-search-glass 1.3s both; }
.la-database-search:hover .la-database-search__fx-ink, .la-database-search.la-on .la-database-search__fx-ink { animation: la-database-search-ink 1.3s both; }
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
@keyframes la-database-search-ink {
  0%, 6% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18%, 78% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-database-search .la-database-search__lens, .la-database-search .la-database-search__glass, .la-database-search .la-database-search__fx-ink { animation: none !important; } }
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
          <circle className="la-database-search__lens" cx="18" cy="18" r="4.4" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-data`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.8" d="M14.7 8.1a1.8 1.8 0 0 1 3.6 0v1.8a1.8 1.8 0 0 1-3.6 0zM6.1 7.7l1.9-1.3v5.2M5.7 14.6a1.8 1.8 0 0 1 3.6 0v1.8a1.8 1.8 0 0 1-3.6 0z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <path d="M21 11.693V5" />
        <path d="M3 12a9 3 0 0 0 8.697 2.998" />
        <path d="M3 5v14a9 3 0 0 0 9.28 2.999" />
        <ellipse cx="12" cy="5" rx="9" ry="3" />
      </g>
      <g mask={`url(#${id}-data)`}>
        <g className="la-database-search__lens">
          <circle className="la-database-search__fx-ink" cx="18" cy="18" r="3" fill="currentColor" stroke="none" />
        </g>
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
