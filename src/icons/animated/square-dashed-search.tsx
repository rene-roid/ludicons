import { type SVGProps, useId } from 'react'

export interface SquareDashedSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found something: the lens leaves its corner, looks up on the right, nothing there; then comes over to the middle, growing as it
// comes closer, and there is a star that only shows through the glass; it lights up to be found, and the lens goes home.
// The star is clipped by a copy of the lens. While the lens is away, the corner of the outline it was covering shows whole.
const css = `
.la-square-dashed-search .la-square-dashed-search__lens, .la-square-dashed-search .la-square-dashed-search__glass { transform-box: view-box; transform-origin: 17px 17px; }
.la-square-dashed-search .la-square-dashed-search__fx-corner { opacity: 0; }
.la-square-dashed-search .la-square-dashed-search__fx-twinkle { opacity: 0; transform-box: view-box; transform-origin: 10.6px 11px; }
.la-square-dashed-search:hover .la-square-dashed-search__lens, .la-square-dashed-search.la-on .la-square-dashed-search__lens { animation: la-square-dashed-search-lens 1.2s both; }
.la-square-dashed-search:hover .la-square-dashed-search__glass, .la-square-dashed-search.la-on .la-square-dashed-search__glass { animation: la-square-dashed-search-glass 1.2s both; }
.la-square-dashed-search:hover .la-square-dashed-search__fx-corner, .la-square-dashed-search.la-on .la-square-dashed-search__fx-corner { animation: la-square-dashed-search-corner 1.2s both; }
.la-square-dashed-search:hover .la-square-dashed-search__fx-twinkle, .la-square-dashed-search.la-on .la-square-dashed-search__fx-twinkle { animation: la-square-dashed-search-twinkle 1.2s both; }
@keyframes la-square-dashed-search-lens {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17%, 25% { transform: translate(-3.8px, -8.2px) scale(1.3); stroke-width: 1.54; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.17%, 69.17% { transform: translate(-6.4px, -6px) scale(1.7); stroke-width: 1.18; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-square-dashed-search-glass {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17%, 25% { transform: translate(-3.8px, -8.2px) scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.17%, 69.17% { transform: translate(-6.4px, -6px) scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5%, 100% { transform: none; }
}
@keyframes la-square-dashed-search-corner {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-search-twinkle {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  27.5%, 39.17% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67%, 50.83% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { opacity: 1; transform: scale(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { opacity: 1; transform: scale(1.1); animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-search .la-square-dashed-search__lens, .la-square-dashed-search .la-square-dashed-search__glass, .la-square-dashed-search .la-square-dashed-search__fx-corner, .la-square-dashed-search .la-square-dashed-search__fx-twinkle { animation: none !important; } }
`

export function SquareDashedSearchIcon({ size = 24, animate, className, ...props }: SquareDashedSearchIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glassId = `la-square-dashed-search-glass-${uid}`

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
      <defs>
        <clipPath id={glassId}>
          <circle className="la-square-dashed-search__glass" cx="17" cy="17" r="2.6" />
        </clipPath>
      </defs>
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M9 3h1" />
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M9 21h1" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path className="la-square-dashed-search__fx-corner" d="M21 14v1M21 19a2 2 0 0 1-2 2M14 21h1" />
      <g clipPath={`url(#${glassId})`}>
        <g>
          <path className="la-square-dashed-search__fx-twinkle" fill="currentColor" stroke="none" d="M10.6 7.6 11.7 9.9 14.2 10.2 12.35 11.9 12.85 14.4 10.6 13.2 8.35 14.4 8.85 11.9 7 10.2 9.5 9.9z" />
        </g>
      </g>
      <g className="la-square-dashed-search__lens">
        <path d="m21 21-1.875-1.875" />
        <circle cx="17" cy="17" r="3" />
      </g>
    </svg>
  )
}

export default SquareDashedSearchIcon
