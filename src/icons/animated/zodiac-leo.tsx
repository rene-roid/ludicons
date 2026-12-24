import { type SVGProps } from 'react'

export interface ZodiacLeoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lion: the sign turns into his head, with a big shaggy mane; he takes a breath, then his mane shakes out, his
// eyes screw up and his mouth opens wide in a roar.
const css = `
.la-zodiac-leo .la-zodiac-leo__glyph { transform-box: view-box; transform-origin: 12px 10px; }
.la-zodiac-leo .la-zodiac-leo__fx-mane { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-zodiac-leo .la-zodiac-leo__fx-face { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-zodiac-leo .la-zodiac-leo__fx-calm { opacity: 0; }
.la-zodiac-leo .la-zodiac-leo__fx-roar { opacity: 0; }
.la-zodiac-leo:hover .la-zodiac-leo__glyph, .la-zodiac-leo.la-on .la-zodiac-leo__glyph { animation: la-zodiac-leo-glyph 1.2s both, la-zodiac-leo-hide-glyph 1.2s steps(1, end) both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-mane, .la-zodiac-leo.la-on .la-zodiac-leo__fx-mane { animation: la-zodiac-leo-mane 1.2s both, la-zodiac-leo-show-mane 1.2s steps(1, end) both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-face, .la-zodiac-leo.la-on .la-zodiac-leo__fx-face { animation: la-zodiac-leo-face 1.2s both, la-zodiac-leo-show-face 1.2s steps(1, end) both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-calm, .la-zodiac-leo.la-on .la-zodiac-leo__fx-calm { animation: la-zodiac-leo-show-calm 1.2s steps(1, end) both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-roar, .la-zodiac-leo.la-on .la-zodiac-leo__fx-roar { animation: la-zodiac-leo-show-roar 1.2s steps(1, end) both; }
@keyframes la-zodiac-leo-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17%, 90% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-zodiac-leo-hide-glyph {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-leo-mane {
  0%, 9.17% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83%, 40% { transform: scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 71.67% { transform: scale(1.04) rotate(15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.83% { transform: scale(1) rotate(30deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { transform: scale(.55) rotate(30deg); }
}
@keyframes la-zodiac-leo-show-mane {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-leo-face {
  0%, 9.17% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83%, 40% { transform: scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: none; }
  80.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { transform: scale(.55); }
}
@keyframes la-zodiac-leo-show-face {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-leo-show-calm {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  42.5% { opacity: 0; }
  73.33% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-leo-show-roar {
  0% { opacity: 0; }
  42.5% { opacity: 1; }
  73.33% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-leo .la-zodiac-leo__glyph, .la-zodiac-leo .la-zodiac-leo__fx-mane, .la-zodiac-leo .la-zodiac-leo__fx-face, .la-zodiac-leo .la-zodiac-leo__fx-calm, .la-zodiac-leo .la-zodiac-leo__fx-roar { animation: none !important; } }
`

export function ZodiacLeoIcon({ size = 24, animate, className, ...props }: ZodiacLeoIconProps) {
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
      className={`la-zodiac-leo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-leo__glyph">
        <path d="M10 16c0-4-3-4.5-3-8a5 5 0 0 1 10 0c0 3.466-3 6.196-3 10a3 3 0 0 0 6 0" />
        <circle cx="7" cy="16" r="3" />
      </g>
      <path className="la-zodiac-leo__fx-mane" fill="currentColor" stroke="none" fillRule="evenodd" d="M21.2 12A2.6 2.6 0 0 1 19.967 16.6A2.6 2.6 0 0 1 16.6 19.967A2.6 2.6 0 0 1 12 21.2A2.6 2.6 0 0 1 7.4 19.967A2.6 2.6 0 0 1 4.033 16.6A2.6 2.6 0 0 1 2.8 12A2.6 2.6 0 0 1 4.033 7.4A2.6 2.6 0 0 1 7.4 4.033A2.6 2.6 0 0 1 12 2.8A2.6 2.6 0 0 1 16.6 4.033A2.6 2.6 0 0 1 19.967 7.4A2.6 2.6 0 0 1 21.2 12zM5.6 12a6.4 6.4 0 1 0 12.8 0a6.4 6.4 0 1 0 -12.8 0z" />
      <g className="la-zodiac-leo__fx-face">
        <g className="la-zodiac-leo__fx-calm">
          <path className="la-zodiac-leo__fx-calm-art" fill="currentColor" stroke="none" d="M8.15 10.8a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0zM13.35 10.8a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0zM10 13.2h4l-2 2.2z" />
          <path className="la-zodiac-leo__fx-calm-art" strokeWidth={1.4} d="M12 14.6v1.4M9.8 16.2c.8.7 1.6.7 2.2-.2.6.9 1.4.9 2.2.2" />
        </g>
        <g className="la-zodiac-leo__fx-roar">
          <path className="la-zodiac-leo__fx-roar-art" strokeWidth={1.7} d="m7.9 9 2.4 1.2-2.4 1M16.1 9l-2.4 1.2 2.4 1" />
          <path className="la-zodiac-leo__fx-roar-art" fill="currentColor" stroke="none" d="M8.6 13.2c1-1 5.8-1 6.8 0 .5 2.8-1.1 4.6-3.4 4.6s-3.9-1.8-3.4-4.6z" />
        </g>
      </g>
    </svg>
  )
}

export default ZodiacLeoIcon
