import { useId } from 'react'
import type { SVGProps } from 'react'

export interface UserSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A closer look: the magnifying glass flies up from the corner over the head, growing as it comes near, and the
// person seen through it is enlarged and has a face: they blink and break into a smile before the lens goes back.
const css = `
.la-user-search .la-user-search__lens { transform-box: view-box; transform-origin: 17px 17px; }
.la-user-search .la-user-search__fx-eye { transform-box: fill-box; transform-origin: center; }
.la-user-search .la-user-search__fx-smile { transform-box: fill-box; transform-origin: 50% 0; }
.la-user-search .la-user-search__fx-near, .la-user-search .la-user-search__fx-eye, .la-user-search .la-user-search__fx-smile, .la-user-search .la-user-search__fx-rest { opacity: 0; }
.la-user-search .la-user-search__zoom { transform-box: view-box; transform-origin: 0 0; }
.la-user-search:hover .la-user-search__lens, .la-user-search.la-on .la-user-search__lens { animation: la-user-search-fly 1.25s both; }
.la-user-search:hover .la-user-search__glass, .la-user-search.la-on .la-user-search__glass { animation: la-user-search-weight 1.25s both; }
.la-user-search:hover .la-user-search__fx-near, .la-user-search.la-on .la-user-search__fx-near { animation: la-user-search-show 1.25s both; }
.la-user-search:hover .la-user-search__zoom, .la-user-search.la-on .la-user-search__zoom { animation: la-user-search-zoom 1.25s both; }
.la-user-search:hover .la-user-search__fx-eye, .la-user-search.la-on .la-user-search__fx-eye { animation: la-user-search-show 1.25s both, la-user-search-blink 1.25s both; }
.la-user-search:hover .la-user-search__fx-smile, .la-user-search.la-on .la-user-search__fx-smile { animation: la-user-search-show 1.25s both, la-user-search-smile 1.25s both; }
.la-user-search:hover .la-user-search__fx-rest, .la-user-search.la-on .la-user-search__fx-rest { animation: la-user-search-whole 1.25s both; }
@keyframes la-user-search-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  28%, 72% { transform: translate(-7px, -9.4px) rotate(-36deg) scale(2.07); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-user-search-weight {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  28%, 72% { stroke-width: 0.97; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98%, 100% { stroke-width: 2; }
}
@keyframes la-user-search-zoom {
  0% { transform: translate(-15.3px, -15.3px) scale(1.9); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  28%, 72% { transform: translate(-9px, -6.84px) scale(1.9); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98% { transform: translate(-15.3px, -15.3px) scale(1.9); animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; }
}
@keyframes la-user-search-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-user-search-blink {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 48% { transform: scale(1.3, .3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-user-search-smile {
  0%, 46% { transform: scale(.55, .5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-user-search-whole {
  0%, 10% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  10.1% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  25%, 75% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  90% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-user-search .la-user-search__lens, .la-user-search .la-user-search__glass, .la-user-search .la-user-search__fx-near, .la-user-search .la-user-search__zoom, .la-user-search .la-user-search__fx-eye, .la-user-search .la-user-search__fx-smile, .la-user-search .la-user-search__fx-rest { animation: none !important; } }
`

export function UserSearchIcon({ size = 24, animate, className, ...props }: UserSearchIconProps) {
  const id = `la-user-search-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-user-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <circle className="la-user-search__lens" cx="17" cy="17" r="3.8" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-glass`}><circle className="la-user-search__lens" cx="17" cy="17" r="3" /></clipPath>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <circle cx="10" cy="7" r="4" />
        <path d="M10.3 15H7a4 4 0 0 0-4 4v2" />
        <path className="la-user-search__fx-rest" pathLength={1} d="M10.3 15H13a4 4 0 0 1 4 4v2" />
      </g>
      <g clipPath={`url(#${id}-glass)`}>
        <g className="la-user-search__zoom" strokeWidth={1.05}>
          <circle cx="10" cy="7" r="4" className="la-user-search__fx-near" />
          <path d="M10.3 15H7a4 4 0 0 0-4 4v2" className="la-user-search__fx-near" />
          <path className="la-user-search__fx-eye" d="M8.89 7.02v.01" />
          <path className="la-user-search__fx-eye" d="M11.11 7.02v.01" />
          <path className="la-user-search__fx-smile" d="M8.84 8.49q1.16 1.21 2.32 0" />
        </g>
      </g>
      <g className="la-user-search__lens">
        <g className="la-user-search__glass">
          <circle cx="17" cy="17" r="3" />
          <path d="m21 21-1.9-1.9" />
        </g>
      </g>
    </svg>
  )
}

export default UserSearchIcon
