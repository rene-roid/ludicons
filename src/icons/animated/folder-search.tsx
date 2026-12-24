import { useId, type SVGProps } from 'react'

export interface FolderSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found it: the magnifying glass leaves its corner and searches through the closed folder, and what lies inside is only seen through the lens: nothing here, but there, a star; the glass goes home and the find pops up for all to see.
const css = `
.la-folder-search__lens, .la-folder-search__hole, .la-folder-search__view { transform-box: view-box; transform-origin: 17px 17px; }
.la-folder-search__fx-star { transform-box: view-box; transform-origin: 12.8px 12.6px; }
.la-folder-search__fx-heal, .la-folder-search__fx-inside, .la-folder-search__fx-star { opacity: 0; }
.la-folder-search:hover .la-folder-search__lens, .la-folder-search.la-on .la-folder-search__lens { animation: la-folder-search-search 1.2s both, la-folder-search-thin 1.2s both; }
.la-folder-search:hover .la-folder-search__hole, .la-folder-search.la-on .la-folder-search__hole { animation: la-folder-search-search 1.2s both; }
.la-folder-search:hover .la-folder-search__view, .la-folder-search.la-on .la-folder-search__view { animation: la-folder-search-search 1.2s both; }
.la-folder-search:hover .la-folder-search__fx-heal, .la-folder-search.la-on .la-folder-search__fx-heal { animation: la-folder-search-heal 1.2s both; }
.la-folder-search:hover .la-folder-search__fx-inside, .la-folder-search.la-on .la-folder-search__fx-inside { animation: la-folder-search-inside 1.2s steps(1, end) both; }
.la-folder-search:hover .la-folder-search__fx-star, .la-folder-search.la-on .la-folder-search__fx-star { animation: la-folder-search-star 1.2s both; }
@keyframes la-folder-search-search {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  17%, 23% { transform: translate(-8.4px, -4.4px) scale(1.75); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  42%, 56% { transform: translate(-4.199999999999999px, -4.4px) scale(1.75); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-folder-search-thin {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  17%, 56% { stroke-width: 1.2; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  76%, 100% { stroke-width: 2; }
}
@keyframes la-folder-search-heal {
  0% { opacity: 0; stroke-dasharray: 0 60; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: 0 60; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  15%, 62% { opacity: 1; stroke-dasharray: 18.4 60; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  74% { opacity: 1; stroke-dasharray: 0 60; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; stroke-dasharray: 0 60; }
}
@keyframes la-folder-search-inside {
  0% { opacity: 0; }
  29% { opacity: 1; }
  56%, 100% { opacity: 0; }
}
@keyframes la-folder-search-star {
  0% { transform: scale(.75); opacity: 0; animation-timing-function: steps(1, end); }
  56% { transform: scale(.75); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 82% { transform: scale(1.2); opacity: 1; animation-timing-function: ease-in; }
  92% { transform: scale(.1) rotate(70deg); opacity: 1; animation-timing-function: steps(1, end); }
  92.1%, 100% { transform: scale(.1) rotate(70deg); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-search .la-folder-search__lens, .la-folder-search .la-folder-search__hole, .la-folder-search .la-folder-search__view, .la-folder-search .la-folder-search__fx-heal, .la-folder-search .la-folder-search__fx-inside, .la-folder-search .la-folder-search__fx-star { animation: none !important; } }
`

export function FolderSearchIcon({ size = 24, animate, className, ...props }: FolderSearchIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-folder-search-clear-${uid}`
  const viewId = `la-folder-search-view-${uid}`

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
      className={`la-folder-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <g className="la-folder-search__hole" fill="black" stroke="black" strokeWidth={3.2}>
          <circle cx="17" cy="17" r="3" />
          <path d="m21 21-1.9-1.9" />
          </g>
        </mask>
        <mask id={viewId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <circle className="la-folder-search__view" cx="17" cy="17" r="2.3" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <path className="la-folder-search__fx-heal" d="M22 12.1V18a2 2 0 0 1-2 2h-9.3" />
        <path className="la-folder-search__fx-star" d="M12.8 8.6L13.88 11.11L16.6 11.36L14.55 13.17L15.15 15.84L12.8 14.44L10.45 15.84L11.05 13.17L9 11.36L11.72 11.11Z" fill="currentColor" strokeWidth={1} />
      </g>
      <path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1" />
      <g mask={`url(#${viewId})`}>
        <g className="la-folder-search__fx-inside">
          <path className="la-folder-search__fx-inside-star" d="M12.8 9.6L13.61 11.48L15.65 11.67L14.11 13.03L14.56 15.03L12.8 13.98L11.04 15.03L11.49 13.03L9.95 11.67L11.99 11.48Z" fill="currentColor" strokeWidth={1} />
        </g>
      </g>
      <g className="la-folder-search__lens">
        <path d="m21 21-1.9-1.9" />
        <circle cx="17" cy="17" r="3" />
      </g>
    </svg>
  )
}

export default FolderSearchIcon
