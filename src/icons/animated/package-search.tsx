import { type SVGProps, useId } from 'react'

export interface PackageSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tracking: the glass lifts out of its corner and goes over the top of the box and down to its side, where it
// finds the label: the side lights up solid with the label in white, and stays marked while the glass goes
// home.
const css = `
.la-package-search .la-package-search__fx-whole, .la-package-search .la-package-search__fx-found { opacity: 0; }
.la-package-search .la-package-search__fx-found { transform-box: view-box; transform-origin: 7.5px 14.5px; }
.la-package-search:hover .la-package-search__lens, .la-package-search.la-on .la-package-search__lens { animation: la-package-search-lens 1.05s both; }
.la-package-search:hover .la-package-search__cut, .la-package-search.la-on .la-package-search__cut { animation: la-package-search-cut 1.05s both; }
.la-package-search:hover .la-package-search__fx-whole, .la-package-search.la-on .la-package-search__fx-whole { animation: la-package-search-whole 1.05s both; }
.la-package-search:hover .la-package-search__fx-found, .la-package-search.la-on .la-package-search__fx-found { animation: la-package-search-found 1.05s both; }
@keyframes la-package-search-lens {
  0%, 1.9% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71%, 29.52% { transform: translate(-6.5px, -8.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.57%, 60.95% { transform: translate(-11px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-package-search-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.71% { opacity: 0; animation-timing-function: steps(1, end); }
  80.95%, 100% { opacity: 1; }
}
@keyframes la-package-search-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; animation-timing-function: steps(1, end); }
  80.95%, 100% { opacity: 0; }
}
@keyframes la-package-search-found {
  0% { opacity: 0; transform: scale(.05); animation-timing-function: steps(1, end); }
  44.76% { opacity: 1; transform: scale(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.95%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96.19% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  96.29%, 100% { opacity: 0; transform: scale(.05); }
}
@media (prefers-reduced-motion: reduce) { .la-package-search .la-package-search__lens, .la-package-search .la-package-search__cut, .la-package-search .la-package-search__fx-whole, .la-package-search .la-package-search__fx-found { animation: none !important; } }
`

export function PackageSearchIcon({ size = 24, animate, className, ...props }: PackageSearchIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sideId = `la-package-search-side-${uid}`
  const labelId = `la-package-search-label-${uid}`
  const haloId = `la-package-search-halo-${uid}`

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
        <clipPath id={sideId}>
          <path d="M3 7.5l9 4.6V22.2L4 17.7a2 2 0 0 1-1-1.7z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={labelId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path d="m6.2 12.4 2.8 1.6M6.2 15.4 9 17" stroke="#000" strokeWidth={1.5} />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={haloId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <g className="la-package-search__lens">
            <circle cx="18.5" cy="16.5" r="2.5" fill="#000" stroke="#000" strokeWidth={4.6} />
            <path d="M20.27 18.27 22 20" stroke="#000" strokeWidth={4.6} />
          </g>
        </mask>
      </defs>
      <path className="la-package-search__cut" d="M21 10.498V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559" />
      <g mask={`url(#${haloId})`}>
        <path className="la-package-search__fx-whole" d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <path d="M12 22V12" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path d="m7.5 4.27 8.997 5.148" />
        <g clipPath={`url(#${sideId})`}>
          <g mask={`url(#${labelId})`}>
            <circle className="la-package-search__fx-found" cx="7.5" cy="14.5" r="10" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <g className="la-package-search__lens">
        <path d="M20.27 18.27 22 20" />
        <circle cx="18.5" cy="16.5" r="2.5" />
      </g>
    </svg>
  )
}

export default PackageSearchIcon
