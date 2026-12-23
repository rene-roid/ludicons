import { useId } from 'react'
import type { SVGProps } from 'react'

export interface FilmIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Showing a love story: the strip is pulled down through the gate one frame at a time, click, click, click, click, holding
// still between pulls; a small heart comes in on one frame, a big one on the next, and both run out at the bottom.
// Lines repeat every 9u: copies parked above follow the real ones, clipped to the film's edge.
const css = `
.la-film .la-film__fx-more { opacity: 0; }
.la-film:hover .la-film__strip, .la-film.la-on .la-film__strip { animation: la-film-advance 1.2s both; }
.la-film:hover .la-film__fx-more, .la-film.la-on .la-film__fx-more { animation: la-film-more 1.2s steps(1, end) both; }
@keyframes la-film-advance {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  16%, 28% { transform: translateY(9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  41%, 55% { transform: translateY(18px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  68%, 82% { transform: translateY(27px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  97% { transform: translateY(36px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-film-more {
  0% { opacity: 0; }
  2% { opacity: 1; }
  98%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-film .la-film__strip, .la-film .la-film__fx-more { animation: none !important; } }
`

export function FilmIcon({ size = 24, animate, className, ...props }: FilmIconProps) {
  const clipId = `la-film-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect x="3" y="3" width="18" height="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="la-film__strip">
          <path d="M3 7.5h4" />
          <path d="M3 12h18" />
          <path d="M3 16.5h4" />
          <path d="M17 7.5h4" />
          <path d="M17 16.5h4" />
          <path className="la-film__fx-more" d="M3 3h18M3-6h18M3-15h18M3-24h18M3-1.5h4M17-1.5h4M3-10.5h4M17-10.5h4M3-19.5h4M17-19.5h4M3-28.5h4M17-28.5h4" />
          <path className="la-film__fx-more" transform="translate(12 -1.3) scale(.8)" d="M0 2.6-2.5.2A1.6 1.6 0 0 1 0-1.7 1.6 1.6 0 0 1 2.5.2z" fill="currentColor" strokeWidth={1} />
          <path className="la-film__fx-more" transform="translate(12 -10.4) scale(1.2)" d="M0 2.6-2.5.2A1.6 1.6 0 0 1 0-1.7 1.6 1.6 0 0 1 2.5.2z" fill="currentColor" strokeWidth={1} />
        </g>
      </g>
      <path d="M7 3v18" />
      <path d="M17 3v18" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default FilmIcon
