import { type SVGProps, useId } from 'react'

export interface SearchExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching runs into a problem: the exclamation mark is carried up out of the glass as lines race through it,
// nothing stops, and the mark drops back in from above and lands hard, knocking the glass down.
const css = `
.la-search-exclamation-point .la-search-exclamation-point__fx-row { opacity: 0; }
.la-search-exclamation-point:hover .la-search-exclamation-point__lens, .la-search-exclamation-point.la-on .la-search-exclamation-point__lens { animation: la-search-exclamation-point-lens 0.96s both; }
.la-search-exclamation-point:hover .la-search-exclamation-point__mark, .la-search-exclamation-point.la-on .la-search-exclamation-point__mark { animation: la-search-exclamation-point-mark 0.96s both; }
.la-search-exclamation-point:hover .la-search-exclamation-point__fx-row, .la-search-exclamation-point.la-on .la-search-exclamation-point__fx-row { animation: la-search-exclamation-point-rows 0.96s both; }
@keyframes la-search-exclamation-point-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.54% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.79% { transform: translate(0.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.29%, 66.67% { transform: none; animation-timing-function: steps(1, end); }
  67.71% { transform: translate(1px, 1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.58%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-mark {
  0%, 6.25% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.92% { transform: translate(0px, -14px); animation-timing-function: linear; }
  53.13% { transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.71%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-rows {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  6.25% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  51.04% { opacity: 1; transform: translate(0px, -31px); animation-timing-function: steps(1, end); }
  51.56%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-search-exclamation-point .la-search-exclamation-point__lens, .la-search-exclamation-point .la-search-exclamation-point__mark, .la-search-exclamation-point .la-search-exclamation-point__fx-row { animation: none !important; } }
`

export function SearchExclamationPointIcon({ size = 24, animate, className, ...props }: SearchExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glassId = `la-search-exclamation-point-glass-${uid}`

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
      <defs>
        <clipPath id={glassId}>
          <circle cx="11" cy="11" r="6.6" />
        </clipPath>
      </defs>
      <g className="la-search-exclamation-point__lens">
        <g clipPath={`url(#${glassId})`}>
          <g className="la-search-exclamation-point__mark">
            <path d="M11 7v4" />
            <path d="M11 15h.01" />
          </g>
          <path className="la-search-exclamation-point__fx-row" d="M7 21h8M7 25.5h5M7 30h8M7 34.5h6" />
        </g>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchExclamationPointIcon
