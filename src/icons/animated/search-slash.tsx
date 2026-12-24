import { type SVGProps, useId } from 'react'

export interface SearchSlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No results: the slash is pulled out and the glass sweeps over a list whose lines race up through it; as it
// settles, the slash is drawn across the empty glass again.
const css = `
.la-search-slash .la-search-slash__fx-row { opacity: 0; }
.la-search-slash:hover .la-search-slash__lens, .la-search-slash.la-on .la-search-slash__lens { animation: la-search-slash-lens 0.96s both; }
.la-search-slash:hover .la-search-slash__fx-row, .la-search-slash.la-on .la-search-slash__fx-row { animation: la-search-slash-fx-row 0.96s both; }
.la-search-slash:hover .la-search-slash__slash, .la-search-slash.la-on .la-search-slash__slash { animation: la-search-slash-slash 0.96s both; }
@keyframes la-search-slash-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.54% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.79% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17%, 100% { transform: none; }
}
@keyframes la-search-slash-fx-row {
  0%, 5.21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .8); }
  56.25% { opacity: 1; transform: translateY(-31px); animation-timing-function: steps(1, end); }
  56.77%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-slash-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12.6% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  59.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84.38%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-slash .la-search-slash__lens, .la-search-slash .la-search-slash__fx-row, .la-search-slash .la-search-slash__slash { animation: none !important; } }
`

export function SearchSlashIcon({ size = 24, animate, className, ...props }: SearchSlashIconProps) {
  const id = `la-search-slash-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-search-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <circle cx="11" cy="11" r="6.6" />
        </clipPath>
      </defs>
      <g className="la-search-slash__lens">
        <g clipPath={`url(#${id}-glass)`}>
          <path className="la-search-slash__fx-row" d="M7 21h8M7 25.5h5M7 30h8M7 34.5h6" />
        </g>
        <path className="la-search-slash__slash" pathLength={1} d="m13.5 8.5-5 5" />
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchSlashIcon
