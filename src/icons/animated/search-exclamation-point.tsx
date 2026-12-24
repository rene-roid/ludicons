import { type SVGProps, useId } from 'react'

export interface SearchExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Watch out: the exclamation mark is carried up out of the glass as the lines of a list race through it, and as
// the glass settles it comes down again from above and eases to a stop in the middle.
const css = `
.la-search-exclamation-point .la-search-exclamation-point__fx-row { opacity: 0; }
.la-search-exclamation-point:hover .la-search-exclamation-point__lens, .la-search-exclamation-point.la-on .la-search-exclamation-point__lens { animation: la-search-exclamation-point-lens 0.96s both; }
.la-search-exclamation-point:hover .la-search-exclamation-point__fx-row, .la-search-exclamation-point.la-on .la-search-exclamation-point__fx-row { animation: la-search-exclamation-point-fx-row 0.96s both; }
.la-search-exclamation-point:hover .la-search-exclamation-point__mark, .la-search-exclamation-point.la-on .la-search-exclamation-point__mark { animation: la-search-exclamation-point-mark 0.96s both; }
@keyframes la-search-exclamation-point-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.54% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.79% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-fx-row {
  0%, 5.21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .8); }
  56.25% { opacity: 1; transform: translateY(-31px); animation-timing-function: steps(1, end); }
  56.77%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-exclamation-point-mark {
  0%, 3.13% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20.83%, 54.17% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  88.54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-search-exclamation-point .la-search-exclamation-point__lens, .la-search-exclamation-point .la-search-exclamation-point__fx-row, .la-search-exclamation-point .la-search-exclamation-point__mark { animation: none !important; } }
`

export function SearchExclamationPointIcon({ size = 24, animate, className, ...props }: SearchExclamationPointIconProps) {
  const id = `la-search-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-glass`}>
          <circle cx="11" cy="11" r="6.6" />
        </clipPath>
      </defs>
      <g className="la-search-exclamation-point__lens">
        <g clipPath={`url(#${id}-glass)`}>
          <path className="la-search-exclamation-point__fx-row" d="M7 21h8M7 25.5h5M7 30h8M7 34.5h6" />
        </g>
        <g clipPath={`url(#${id}-glass)`}>
          <g className="la-search-exclamation-point__mark">
            <path d="M11 7v4" />
            <path d="M11 15h.01" />
          </g>
        </g>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchExclamationPointIcon
