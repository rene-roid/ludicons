import { type SVGProps, useId } from 'react'

export interface FilmIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing: the strip runs through the gate one frame at a time, and one of the frames that comes past holds a solid
// play mark. Its lines repeat every 9u: copies parked above follow the real ones, clipped to the edge of the film.
const css = `
.la-film .la-film__fx-more { opacity: 0; }
.la-film:hover .la-film__strip, .la-film.la-on .la-film__strip { animation: la-film-strip 1s both; }
.la-film:hover .la-film__fx-more, .la-film.la-on .la-film__fx-more { animation: la-film-more 1s both; }
@keyframes la-film-strip {
  0%, 1% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 33% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 66% { transform: translateY(18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translateY(27px); animation-timing-function: steps(1, end); }
  94.5%, 100% { transform: none; }
}
@keyframes la-film-more {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; animation-timing-function: steps(1, end); }
  94.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-film .la-film__strip, .la-film .la-film__fx-more { animation: none !important; } }
`

export function FilmIcon({ size = 24, animate, className, ...props }: FilmIconProps) {
  const id = `la-film-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-film${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-edge`}>
          <rect x="3" y="3" width="18" height="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-edge)`}>
        <g className="la-film__strip">
          <path d="M3 7.5h4" />
          <path d="M3 12h18" />
          <path d="M3 16.5h4" />
          <path d="M17 7.5h4" />
          <path d="M17 16.5h4" />
          <path className="la-film__fx-more" d="M3 3h18M3-6h18M3-15h18M3-1.5h4M17-1.5h4M3-10.5h4M17-10.5h4M3-19.5h4M17-19.5h4" />
          <path className="la-film__fx-more" fill="currentColor" strokeWidth={1} d="M10.6-3.7 14.6-1.5l-4 2.2z" />
        </g>
      </g>
      <path d="M7 3v18" />
      <path d="M17 3v18" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default FilmIcon
