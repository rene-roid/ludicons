import { type SVGProps, useId } from 'react'

export interface TextSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found in the text: the glass slides out over the middle line and back again, and the words it has been over
// are left thick and solid, highlighted as the match, before they settle back into the text.
const css = `
.la-text-search:hover .la-text-search__lens, .la-text-search.la-on .la-text-search__lens { animation: la-text-search-lens 1.04s both; }
.la-text-search:hover .la-text-search__match, .la-text-search.la-on .la-text-search__match { animation: la-text-search-match 1.04s both; }
@keyframes la-text-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.85%, 33.65% { transform: translate(-11px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.54%, 100% { transform: none; }
}
@keyframes la-text-search-match {
  0% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28.85%, 33.65% { stroke-width: 4px; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.47; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.54%, 75% { stroke-width: 4px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.38%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-text-search .la-text-search__lens, .la-text-search .la-text-search__match { animation: none !important; } }
`

export function TextSearchIcon({ size = 24, animate, className, ...props }: TextSearchIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-text-search-clear-${uid}`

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
      className={`la-text-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={clearId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-text-search__lens" stroke="#000">
            <circle cx="17" cy="15" r="4.3" fill="#000" />
            <path d="m21 19-1-1" strokeWidth={4.4} />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <path d="M21 5H3" />
        <path className="la-text-search__match" pathLength={1} d="M10 12H3" />
        <path d="M10 19H3" />
      </g>
      <g className="la-text-search__lens">
        <circle cx="17" cy="15" r="3" />
        <path d="m21 19-1.9-1.9" />
      </g>
    </svg>
  )
}

export default TextSearchIcon
