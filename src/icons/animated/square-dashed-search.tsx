import { type SVGProps } from 'react'

export interface SquareDashedSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching: the magnifying glass sets off along the bottom of the selected area, up its left side, back along the
// top, and comes home to its corner, one smooth lap.
const css = `
.la-square-dashed-search:hover .la-square-dashed-search__lens-x, .la-square-dashed-search.la-on .la-square-dashed-search__lens-x { animation: la-square-dashed-search-lens-x 1.08s both; }
.la-square-dashed-search:hover .la-square-dashed-search__lens-y, .la-square-dashed-search.la-on .la-square-dashed-search__lens-y { animation: la-square-dashed-search-lens-y 1.08s both; }
@keyframes la-square-dashed-search-lens-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.19% { transform: translate(-7.4px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70.37% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.3%, 100% { transform: none; }
}
@keyframes la-square-dashed-search-lens-y {
  0%, 11.11% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.85% { transform: translate(0px, -7.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.3%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-search .la-square-dashed-search__lens-x, .la-square-dashed-search .la-square-dashed-search__lens-y { animation: none !important; } }
`

export function SquareDashedSearchIcon({ size = 24, animate, className, ...props }: SquareDashedSearchIconProps) {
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
      className={`la-square-dashed-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M9 21h1" />
      <path d="M9 3h1" />
      <g className="la-square-dashed-search__lens-x">
        <g className="la-square-dashed-search__lens-y">
          <path d="m21 21-1.875-1.875" />
          <circle cx="17" cy="17" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default SquareDashedSearchIcon
