import { useId, type SVGProps } from 'react'

export interface PackageSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking for the label: the magnifying glass leaves its corner and goes over the parcel face by face, the front, then
// the lid, tilting as it looks, and glides back home; the corner it cut out closes up while it is away.
const css = `
.la-package-search .la-package-search__lens, .la-package-search .la-package-search__hole { transform-box: view-box; transform-origin: 18.5px 16.5px; }
.la-package-search .la-package-search__fx-heal { opacity: 0; }
.la-package-search:hover .la-package-search__lens, .la-package-search.la-on .la-package-search__lens, .la-package-search:hover .la-package-search__hole, .la-package-search.la-on .la-package-search__hole { animation: la-package-search-lens-act 1.2s both; }
.la-package-search:hover .la-package-search__fx-heal, .la-package-search.la-on .la-package-search__fx-heal { animation: la-package-search-heal-act 1.2s both; }
@keyframes la-package-search-lens-act {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24%, 34% { transform: translate(-10.8px, -2.2px) rotate(12deg); animation-timing-function: ease-in-out; }
  54%, 66% { transform: translate(-6.8px, -9.6px) rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-package-search-heal-act {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-package-search .la-package-search__lens, .la-package-search .la-package-search__hole, .la-package-search .la-package-search__fx-heal { animation: none !important; } }
`

export function PackageSearchIcon({ size = 24, animate, className, ...props }: PackageSearchIconProps) {
  const mask = `la-package-search-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-package-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <g className="la-package-search__hole" stroke="black" strokeWidth={3.4}>
            <circle cx="18.5" cy="16.5" r="2.5" fill="black" />
            <path d="M20.27 18.27 22 20" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path d="M12 22V12" />
        <path d="M21 10.498V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path d="m7.5 4.27 8.997 5.148" />
        <path className="la-package-search__fx-heal" d="M21 10.4V16a2 2 0 0 1-1 1.73l-6.1 3.5" />
      </g>
      <g className="la-package-search__lens">
        <path d="M20.27 18.27 22 20" />
        <circle cx="18.5" cy="16.5" r="2.5" />
      </g>
    </svg>
  )
}

export default PackageSearchIcon
