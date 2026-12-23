import type { SVGProps } from 'react'

export interface SearchExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hunting around: the magnifier sweeps to one side and to the other in a loop, swung by its handle, the
// exclamation mark slumping over inside; then it snaps upright to attention, hops and stamps down, and the lens
// jolts.
const css = `
.la-search-exclamation-point .la-search-exclamation-point__swing { transform-box: view-box; transform-origin: 21px 21px; }
.la-search-exclamation-point .la-search-exclamation-point__mark { transform-box: view-box; transform-origin: 11px 13px; }
.la-search-exclamation-point:hover .la-search-exclamation-point__reach, .la-search-exclamation-point.la-on .la-search-exclamation-point__reach { animation: la-search-exclamation-point-reach 1.15s both; }
.la-search-exclamation-point:hover .la-search-exclamation-point__swing, .la-search-exclamation-point.la-on .la-search-exclamation-point__swing { animation: la-search-exclamation-point-swing 1.15s both; }
.la-search-exclamation-point:hover .la-search-exclamation-point__mark, .la-search-exclamation-point.la-on .la-search-exclamation-point__mark { animation: la-search-exclamation-point-alert 1.15s both; }
@keyframes la-search-exclamation-point-reach {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translate(1.6px, 1.6px); animation-timing-function: ease-in-out; }
  17% { transform: none; animation-timing-function: ease-out; }
  28.5% { transform: translate(-1.6px, -1.6px); animation-timing-function: ease-in; }
  40% { transform: none; animation-timing-function: ease-out; }
  47% { transform: translate(1.4px, 1.4px); animation-timing-function: ease-in-out; }
  54% { transform: none; }
  63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 72% { transform: translate(1.7px, 1.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-alert {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 46% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: translateY(-1.3px); }
  58% { transform: translateY(-1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-search-exclamation-point .la-search-exclamation-point__reach, .la-search-exclamation-point .la-search-exclamation-point__swing, .la-search-exclamation-point .la-search-exclamation-point__mark { animation: none !important; } }
`

export function SearchExclamationPointIcon({ size = 24, animate, className, ...props }: SearchExclamationPointIconProps) {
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
      className={`la-search-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-search-exclamation-point__reach">
        <g className="la-search-exclamation-point__swing">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <g className="la-search-exclamation-point__mark">
            <path d="M11 7v4" />
            <path d="M11 15h.01" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default SearchExclamationPointIcon
