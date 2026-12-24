import { type SVGProps, useId } from 'react'

export interface ZodiacVirgoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The maiden: the sign turns into a girl with long hair; a flower opens in it by her temple, and she smiles and
// winks.
const css = `
.la-zodiac-virgo .la-zodiac-virgo__glyph { transform-box: view-box; transform-origin: 12px 12px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-girl { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-flower { opacity: 0; transform-box: view-box; transform-origin: 18px 5.6px; }
.la-zodiac-virgo .la-zodiac-virgo__halo { transform: scale(0); transform-box: view-box; transform-origin: 18px 5.6px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-open { opacity: 0; }
.la-zodiac-virgo .la-zodiac-virgo__fx-wink { opacity: 0; }
.la-zodiac-virgo:hover .la-zodiac-virgo__glyph, .la-zodiac-virgo.la-on .la-zodiac-virgo__glyph { animation: la-zodiac-virgo-glyph 1.2s both, la-zodiac-virgo-hide-glyph 1.2s steps(1, end) both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-girl, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-girl { animation: la-zodiac-virgo-girl 1.2s both, la-zodiac-virgo-show-girl 1.2s steps(1, end) both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-flower, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-flower { animation: la-zodiac-virgo-flower 1.2s both, la-zodiac-virgo-show-flower 1.2s steps(1, end) both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__halo, .la-zodiac-virgo.la-on .la-zodiac-virgo__halo { animation: la-zodiac-virgo-halo 1.2s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-open, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-open { animation: la-zodiac-virgo-show-open 1.2s steps(1, end) both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-wink, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-wink { animation: la-zodiac-virgo-show-wink 1.2s steps(1, end) both; }
@keyframes la-zodiac-virgo-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17%, 90% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-zodiac-virgo-hide-glyph {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-virgo-girl {
  0%, 9.17% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67% { transform: none; }
  80% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { transform: scale(.6); }
}
@keyframes la-zodiac-virgo-show-girl {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-virgo-flower {
  0%, 31.67% { transform: rotate(-90deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67%, 75% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 100% { transform: rotate(40deg) scale(.2); }
}
@keyframes la-zodiac-virgo-show-flower {
  0% { opacity: 0; }
  31.67% { opacity: 1; }
  83.33% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-virgo-halo {
  0%, 31.67% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67%, 75% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 90%, 100% { transform: scale(0); }
}
@keyframes la-zodiac-virgo-show-open {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  53.33% { opacity: 0; }
  70% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-virgo-show-wink {
  0% { opacity: 0; }
  53.33% { opacity: 1; }
  70% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-virgo .la-zodiac-virgo__glyph, .la-zodiac-virgo .la-zodiac-virgo__fx-girl, .la-zodiac-virgo .la-zodiac-virgo__fx-flower, .la-zodiac-virgo .la-zodiac-virgo__halo, .la-zodiac-virgo .la-zodiac-virgo__fx-open, .la-zodiac-virgo .la-zodiac-virgo__fx-wink { animation: none !important; } }
`

export function ZodiacVirgoIcon({ size = 24, animate, className, ...props }: ZodiacVirgoIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-zodiac-virgo-halo-${uid}`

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
      className={`la-zodiac-virgo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-zodiac-virgo__halo" fill="black" stroke="none" d="M13.1 5.6a4.9 4.9 0 1 0 9.8 0a4.9 4.9 0 1 0 -9.8 0z" />
        </mask>
      </defs>
      <g className="la-zodiac-virgo__glyph">
        <path d="M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5" />
        <path d="M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1-5 5" />
        <path d="M6 19V6a3 3 0 0 0-3-3" />
        <path d="M6 5.5a1 1 0 0 1 5 0V19" />
      </g>
      <g mask={`url(#${haloId})`}>
        <g className="la-zodiac-virgo__fx-girl">
          <path className="la-zodiac-virgo__fx-girl-art" fill="currentColor" stroke="none" fillRule="evenodd" d="M12 2C7 2 4.2 5.4 4.2 10c0 4.6-.4 7.6-2.4 10.4 1.8 1.8 5.2 2.2 7.4 1.4h5.6c2.2.8 5.6.4 7.4-1.4-2-2.8-2.4-5.8-2.4-10.4C19.8 5.4 17 2 12 2zM7.2 11.8c2.8-.2 4.8-1.6 5.8-3.8.8 1.8 2 3 3.8 3.4.2 4.2-1.8 7-4.8 7s-4.9-2.6-4.8-6.6z" />
          <path className="la-zodiac-virgo__fx-open" fill="currentColor" stroke="none" d="M8.8 12.9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM13.2 12.9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z" />
          <g className="la-zodiac-virgo__fx-wink">
            <path className="la-zodiac-virgo__fx-wink-art" fill="currentColor" stroke="none" d="M8.8 12.9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z" />
            <path className="la-zodiac-virgo__fx-wink-art" strokeWidth={1.4} d="M13.1 13.2h2.3" />
          </g>
          <path className="la-zodiac-virgo__fx-girl-art" strokeWidth={1.3} d="M10.4 15.5c1 .9 2.2.9 3.2 0" />
        </g>
      </g>
      <path className="la-zodiac-virgo__fx-flower" fill="currentColor" stroke="none" fillRule="evenodd" d="M18 3.3A1.6 1.6 0 0 1 20.187 4.889A1.6 1.6 0 0 1 19.352 7.461A1.6 1.6 0 0 1 16.648 7.461A1.6 1.6 0 0 1 15.813 4.889A1.6 1.6 0 0 1 18 3.3zM16.9 5.6a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0z" />
    </svg>
  )
}

export default ZodiacVirgoIcon
