import type { SVGProps } from 'react'

export interface FileSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching the file: the magnifying glass sweeps over the page, top left, across, and down to the bottom, and back in the middle
// it lights up solid: found.
const css = `
.la-file-search__lens, .la-file-search__fx-solid { transform-box: view-box; transform-origin: 11.5px 14.5px; }
.la-file-search__fx-solid { opacity: 0; }
.la-file-search:hover .la-file-search__lens, .la-file-search.la-on .la-file-search__lens { animation: la-file-search-lens 1s both; }
.la-file-search:hover .la-file-search__fx-solid, .la-file-search.la-on .la-file-search__fx-solid { animation: la-file-search-solid 1s both; }
@keyframes la-file-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  18% { transform: translate(-2.5px, -6.9px) scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34% { transform: translate(1.7px, -2.7px) scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  50% { transform: translate(-2.5px, 0.7px) scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  69%, 100% { transform: none; }
}
@keyframes la-file-search-solid {
  0%, 69% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  69.1% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79%, 85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-file-search .la-file-search__lens, .la-file-search .la-file-search__fx-solid { animation: none !important; } }
`

export function FileSearchIcon({ size = 24, animate, className, ...props }: FileSearchIconProps) {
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
      className={`la-file-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-search__lens">
        <circle className="la-file-search__fx-solid" cx="11.5" cy="14.5" r="2.5" fill="currentColor" />
        <circle cx="11.5" cy="14.5" r="2.5" />
        <path d="M13.3 16.3 15 18" />
      </g>
    </svg>
  )
}

export default FileSearchIcon
