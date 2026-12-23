import type { SVGProps } from 'react'

export interface SearchSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Smart search: the magnifier swings away to look around, while the sparkles go small; it comes back with the
// answer and they flare up with a quarter turn, first the big one, then the little one.
const css = `
.la-search-sparkles .la-search-sparkles__swing { transform-box: view-box; transform-origin: 21px 21px; }
.la-search-sparkles .la-search-sparkles__big { transform-box: view-box; transform-origin: 19px 8px; }
.la-search-sparkles .la-search-sparkles__small { transform-box: view-box; transform-origin: 15px 3px; }
.la-search-sparkles:hover .la-search-sparkles__reach, .la-search-sparkles.la-on .la-search-sparkles__reach { animation: la-search-sparkles-reach 1.15s both; }
.la-search-sparkles:hover .la-search-sparkles__swing, .la-search-sparkles.la-on .la-search-sparkles__swing { animation: la-search-sparkles-swing 1.15s both; }
.la-search-sparkles:hover .la-search-sparkles__big, .la-search-sparkles.la-on .la-search-sparkles__big { animation: la-search-sparkles-flare-big 1.15s both; }
.la-search-sparkles:hover .la-search-sparkles__small, .la-search-sparkles.la-on .la-search-sparkles__small { animation: la-search-sparkles-flare-small 1.15s both; }
@keyframes la-search-sparkles-reach {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translate(1.6px, 1.6px); animation-timing-function: ease-in-out; }
  21% { transform: none; animation-timing-function: ease-out; }
  34% { transform: translate(-0.5px, -0.5px); animation-timing-function: ease-in-out; }
  44% { transform: translate(1.6px, 1.6px); animation-timing-function: ease-in-out; }
  56%, 100% { transform: none; }
}
@keyframes la-search-sparkles-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  21%, 27% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-search-sparkles-flare-big {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 50% { transform: rotate(-90deg) scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 66% { transform: scale(1.38); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-search-sparkles-flare-small {
  0% { transform: none; stroke-width: 2; animation-timing-function: ease-in-out; }
  14%, 66% { transform: rotate(-90deg) scale(.62); stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 80% { transform: scale(1.7); stroke-width: 1.2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-search-sparkles .la-search-sparkles__reach, .la-search-sparkles .la-search-sparkles__swing, .la-search-sparkles .la-search-sparkles__big, .la-search-sparkles .la-search-sparkles__small { animation: none !important; } }
`

export function SearchSparklesIcon({ size = 24, animate, className, ...props }: SearchSparklesIconProps) {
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
      className={`la-search-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-search-sparkles__reach">
        <g className="la-search-sparkles__swing">
          <path d="M18.419 14A8 8 0 1 1 10 3.062" />
          <path d="m21 21-4.34-4.34" />
        </g>
      </g>
      <g className="la-search-sparkles__big">
        <path d="M19 6v4" />
        <path d="M21 8h-4" />
      </g>
      <g className="la-search-sparkles__small">
        <path d="M14 3h2" />
        <path d="M15 2v2" />
      </g>
    </svg>
  )
}

export default SearchSparklesIcon
