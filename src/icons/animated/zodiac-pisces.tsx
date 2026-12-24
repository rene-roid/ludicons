import { type SVGProps } from 'react'

export interface ZodiacPiscesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two fish: both curves of the sign swell into fish, one swimming up and one down, still tied together by the
// cord, and they chase each other round in half a circle.
const css = `
.la-zodiac-pisces .la-zodiac-pisces__all { transform-box: view-box; transform-origin: 12px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-fish { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-zodiac-pisces:hover .la-zodiac-pisces__arcs, .la-zodiac-pisces.la-on .la-zodiac-pisces__arcs { animation: la-zodiac-pisces-hide-arcs 1.2s steps(1, end) both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__all, .la-zodiac-pisces.la-on .la-zodiac-pisces__all { animation: la-zodiac-pisces-all 1.2s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-fish, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-fish { animation: la-zodiac-pisces-fish 1.2s both, la-zodiac-pisces-show-fish 1.2s steps(1, end) both; }
@keyframes la-zodiac-pisces-hide-arcs {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  90.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-pisces-all {
  0%, 10.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  80.08%, 100% { transform: none; }
}
@keyframes la-zodiac-pisces-fish {
  0%, 9.17% { transform: scaleX(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 80% { transform: scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: scaleX(.8); }
}
@keyframes la-zodiac-pisces-show-fish {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  90.83% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-pisces .la-zodiac-pisces__arcs, .la-zodiac-pisces .la-zodiac-pisces__all, .la-zodiac-pisces .la-zodiac-pisces__fx-fish { animation: none !important; } }
`

export function ZodiacPiscesIcon({ size = 24, animate, className, ...props }: ZodiacPiscesIconProps) {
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
      className={`la-zodiac-pisces${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-pisces__all">
        <g className="la-zodiac-pisces__arcs">
          <path d="M19 21a15 15 0 0 1 0-18" />
          <path d="M5 3a15 15 0 0 1 0 18" />
        </g>
        <path d="M20 12H4" />
        <path className="la-zodiac-pisces__fx-fish" fill="currentColor" stroke="none" fillRule="evenodd" d="M6.3 2.6c3.5 3.4 3.7 9.4.9 13.8l2.4 4.2q-3.3-1.5-6.6 0l2.4-4.2c-2.8-4.4-2.6-10.4.9-13.8zM5.2 7.6a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0zM17.7 21.4c-3.5-3.4-3.7-9.4-.9-13.8L14.4 3.4q3.3 1.5 6.6 0l-2.4 4.2c2.8 4.4 2.6 10.4-.9 13.8zM16.6 16.4a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0z" />
      </g>
    </svg>
  )
}

export default ZodiacPiscesIcon
