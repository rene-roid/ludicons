import { type SVGProps, useId } from 'react'

export interface FolderSearch2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found it: the lens grows and searches through the folder, first one side, then the other, where a star comes into
// it; it brings the star back to the middle and closes on it.
const css = `
.la-folder-search-2 .la-folder-search-2__lens, .la-folder-search-2 .la-folder-search-2__view { transform-box: view-box; transform-origin: 11.5px 12.5px; }
.la-folder-search-2 .la-folder-search-2__fx-star { opacity: 0; }
.la-folder-search-2 .la-folder-search-2__fx-star-in { transform-box: view-box; transform-origin: 0 0; }
.la-folder-search-2:hover .la-folder-search-2__lens, .la-folder-search-2.la-on .la-folder-search-2__lens, .la-folder-search-2:hover .la-folder-search-2__view, .la-folder-search-2.la-on .la-folder-search-2__view { animation: la-folder-search-2-lens 1.05s both; }
.la-folder-search-2:hover .la-folder-search-2__thin, .la-folder-search-2.la-on .la-folder-search-2__thin { animation: la-folder-search-2-thin 1.05s both; }
.la-folder-search-2:hover .la-folder-search-2__fx-star, .la-folder-search-2.la-on .la-folder-search-2__fx-star { animation: la-folder-search-2-star 1.05s both; }
.la-folder-search-2:hover .la-folder-search-2__fx-star-in, .la-folder-search-2.la-on .la-folder-search-2__fx-star-in { animation: la-folder-search-2-star-in 1.05s both; }
@keyframes la-folder-search-2-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9%, 25.71% { transform: translate(-3.6px, .1px) scale(1.4); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.48%, 60.95% { transform: translate(3.4px, .1px) scale(1.4); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-folder-search-2-thin {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9%, 60.95% { stroke-width: 1.43px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.43%, 100% { stroke-width: 2px; }
}
@keyframes la-folder-search-2-star {
  0% { opacity: 0; transform: translate(14.9px, 12.6px); animation-timing-function: steps(1, end); }
  26.67%, 60.95% { opacity: 1; transform: translate(14.9px, 12.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.43% { opacity: 1; transform: translate(11.5px, 12.5px); animation-timing-function: steps(1, end); }
  91.62%, 100% { opacity: 0; transform: translate(11.5px, 12.5px); }
}
@keyframes la-folder-search-2-star-in {
  0%, 61.9% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  89.52%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-search-2 .la-folder-search-2__lens, .la-folder-search-2 .la-folder-search-2__view, .la-folder-search-2 .la-folder-search-2__thin, .la-folder-search-2 .la-folder-search-2__fx-star, .la-folder-search-2 .la-folder-search-2__fx-star-in { animation: none !important; } }
`

export function FolderSearch2Icon({ size = 24, animate, className, ...props }: FolderSearch2IconProps) {
  const id = `la-folder-search-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-search-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-view`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-folder-search-2__view" cx="11.5" cy="12.5" r="1.9" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <g mask={`url(#${id}-view)`}>
        <g className="la-folder-search-2__fx-star">
          <path className="la-folder-search-2__fx-star-in" d="M0-2 .6-.62 2.09-.68 .95.31 1.29 1.62 0 .85-1.29 1.62-.95.31-2.09-.68-.6-.62z" fill="currentColor" strokeWidth={.6} />
        </g>
      </g>
      <g className="la-folder-search-2__lens">
        <g className="la-folder-search-2__thin">
          <circle cx="11.5" cy="12.5" r="2.5" />
          <path d="M13.3 14.3 15 16" />
        </g>
      </g>
    </svg>
  )
}

export default FolderSearch2Icon
