import { type SVGProps, useId } from 'react'

export interface ZodiacCapricornIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sea-goat: water rises, and the goat with the tail of a fish leaps up out of it, horns first, slaps its tail
// and dives back under.
const css = `
.la-zodiac-capricorn .la-zodiac-capricorn__glyph { transform-box: view-box; transform-origin: 12px 14px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-sea { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-goat { opacity: 0; transform-box: view-box; transform-origin: 12px 26px; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__glyph, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__glyph { animation: la-zodiac-capricorn-glyph 1.2s both, la-zodiac-capricorn-hide-glyph 1.2s steps(1, end) both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-sea, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-sea { animation: la-zodiac-capricorn-sea 1.2s both, la-zodiac-capricorn-show-sea 1.2s steps(1, end) both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-goat, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-goat { animation: la-zodiac-capricorn-goat 1.2s both, la-zodiac-capricorn-show-goat 1.2s steps(1, end) both; }
@keyframes la-zodiac-capricorn-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17%, 90% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-zodiac-capricorn-hide-glyph {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-capricorn-sea {
  0%, 9.17% { transform: scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83% { transform: none; }
  80% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { transform: scaleX(.3); }
}
@keyframes la-zodiac-capricorn-show-sea {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-capricorn-goat {
  0%, 12.5% { transform: translateY(20px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33%, 63.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.67%, 100% { transform: translateY(20px) rotate(-16deg); }
}
@keyframes la-zodiac-capricorn-show-goat {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  81.67% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-capricorn .la-zodiac-capricorn__glyph, .la-zodiac-capricorn .la-zodiac-capricorn__fx-sea, .la-zodiac-capricorn .la-zodiac-capricorn__fx-goat { animation: none !important; } }
`

export function ZodiacCapricornIcon({ size = 24, animate, className, ...props }: ZodiacCapricornIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const airId = `la-zodiac-capricorn-air-${uid}`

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
      className={`la-zodiac-capricorn${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={airId}>
          <path d="M-4-4h32v23.2H-4z" />
        </clipPath>
      </defs>
      <g className="la-zodiac-capricorn__glyph">
        <path d="M11 21a3 3 0 0 0 3-3V6.5a1 1 0 0 0-7 0" />
        <path d="M7 19V6a3 3 0 0 0-3-3" />
        <circle cx="17" cy="17" r="3" />
      </g>
      <g clipPath={`url(#${airId})`}>
        <g className="la-zodiac-capricorn__fx-goat">
          <path className="la-zodiac-capricorn__fx-goat-art" fill="currentColor" stroke="none" fillRule="evenodd" d="M2.2 9.4 7 5.2Q9 4 10.5 5.6C12.4 8 12 11 14 13.5c1.6 2 3.6 1.1 4-1.5l.2-2.5-3.4-2.9 4.4.8 3.6-2.8-1.8 5c.4 5.4-1.5 10.9-6.5 11.4-4.5.4-6.9-2.5-7.1-6.5L7.2 12 4 11.9Q2 11.2 2.2 9.4zM6.5 8a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0 -1.8 0z" />
          <path className="la-zodiac-capricorn__fx-goat-art" d="M8 5C8.4 2.6 11 1.2 14 2.8" />
          <path className="la-zodiac-capricorn__fx-goat-art" d="M8.6 16.2 4.8 15.6 4.2 18" />
        </g>
      </g>
      <path className="la-zodiac-capricorn__fx-sea" d="M2 21.2c1.7 0 1.7 1.2 3.3 1.2s1.7-1.2 3.4-1.2 1.7 1.2 3.3 1.2 1.7-1.2 3.3-1.2 1.7 1.2 3.4 1.2 1.6-1.2 3.3-1.2" />
    </svg>
  )
}

export default ZodiacCapricornIcon
