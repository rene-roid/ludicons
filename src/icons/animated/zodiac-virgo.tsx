import { type SVGProps } from 'react'

export interface ZodiacVirgoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-virgo .la-zodiac-virgo__fx-star-1 { transform-box: view-box; transform-origin: 3px 3px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-star-2 { transform-box: view-box; transform-origin: 6px 19px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-star-3 { transform-box: view-box; transform-origin: 8.5px 3px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-star-4 { transform-box: view-box; transform-origin: 11px 19px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-star-5 { transform-box: view-box; transform-origin: 13.5px 3px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-star-6 { transform-box: view-box; transform-origin: 18.5px 9px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-star-7 { transform-box: view-box; transform-origin: 16px 21px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-star-8 { transform-box: view-box; transform-origin: 21px 21px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-ink-1, .la-zodiac-virgo .la-zodiac-virgo__fx-ink-2, .la-zodiac-virgo .la-zodiac-virgo__fx-ink-3, .la-zodiac-virgo .la-zodiac-virgo__fx-ink-4, .la-zodiac-virgo .la-zodiac-virgo__fx-star-1, .la-zodiac-virgo .la-zodiac-virgo__fx-star-2, .la-zodiac-virgo .la-zodiac-virgo__fx-star-3, .la-zodiac-virgo .la-zodiac-virgo__fx-star-4, .la-zodiac-virgo .la-zodiac-virgo__fx-star-5, .la-zodiac-virgo .la-zodiac-virgo__fx-star-6, .la-zodiac-virgo .la-zodiac-virgo__fx-star-7, .la-zodiac-virgo .la-zodiac-virgo__fx-star-8 { opacity: 0; }
.la-zodiac-virgo:hover .la-zodiac-virgo__line, .la-zodiac-virgo.la-on .la-zodiac-virgo__line { animation: la-zodiac-virgo-line 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-ink-1, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-ink-1 { animation: la-zodiac-virgo-fx-ink-1 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-ink-2, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-ink-2 { animation: la-zodiac-virgo-fx-ink-2 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-ink-3, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-ink-3 { animation: la-zodiac-virgo-fx-ink-3 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-ink-4, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-ink-4 { animation: la-zodiac-virgo-fx-ink-4 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-1, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-1 { animation: la-zodiac-virgo-fx-star-1 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-2, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-2 { animation: la-zodiac-virgo-fx-star-2 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-3, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-3 { animation: la-zodiac-virgo-fx-star-3 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-4, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-4 { animation: la-zodiac-virgo-fx-star-4 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-5, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-5 { animation: la-zodiac-virgo-fx-star-5 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-6, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-6 { animation: la-zodiac-virgo-fx-star-6 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-7, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-7 { animation: la-zodiac-virgo-fx-star-7 1s both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-star-8, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-star-8 { animation: la-zodiac-virgo-fx-star-8 1s both; }
@keyframes la-zodiac-virgo-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-virgo-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  48.06%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-virgo-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  44.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  61.27%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-virgo-fx-ink-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  57.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  75.95%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-virgo-fx-ink-4 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  71.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-virgo-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 51.06% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.06%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-virgo-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-virgo-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 50.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.78%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-virgo-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 64.27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.27%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-virgo-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 63.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.38%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-virgo-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 78.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-virgo-fx-star-7 {
  0%, 10.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29.4%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-virgo-fx-star-8 {
  0%, 11.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  30.8%, 78.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-virgo .la-zodiac-virgo__line, .la-zodiac-virgo .la-zodiac-virgo__fx-ink-1, .la-zodiac-virgo .la-zodiac-virgo__fx-ink-2, .la-zodiac-virgo .la-zodiac-virgo__fx-ink-3, .la-zodiac-virgo .la-zodiac-virgo__fx-ink-4, .la-zodiac-virgo .la-zodiac-virgo__fx-star-1, .la-zodiac-virgo .la-zodiac-virgo__fx-star-2, .la-zodiac-virgo .la-zodiac-virgo__fx-star-3, .la-zodiac-virgo .la-zodiac-virgo__fx-star-4, .la-zodiac-virgo .la-zodiac-virgo__fx-star-5, .la-zodiac-virgo .la-zodiac-virgo__fx-star-6, .la-zodiac-virgo .la-zodiac-virgo__fx-star-7, .la-zodiac-virgo .la-zodiac-virgo__fx-star-8 { animation: none !important; } }
`

export function ZodiacVirgoIcon({ size = 24, animate, className, ...props }: ZodiacVirgoIconProps) {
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
      <g className="la-zodiac-virgo__line">
        <path d="M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5" />
        <path d="M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1-5 5" />
        <path d="M6 19V6a3 3 0 0 0-3-3" />
        <path d="M6 5.5a1 1 0 0 1 5 0V19" />
      </g>
      <path className="la-zodiac-virgo__fx-ink-1" pathLength={1} d="M6 19V6a3 3 0 0 0-3-3" />
      <path className="la-zodiac-virgo__fx-ink-2" pathLength={1} d="M6 5.5a1 1 0 0 1 5 0V19" />
      <path className="la-zodiac-virgo__fx-ink-3" pathLength={1} d="M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5" />
      <path className="la-zodiac-virgo__fx-ink-4" pathLength={1} d="M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1-5 5" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-virgo__fx-star-1" cx="3" cy="3" r="1.5" />
        <circle className="la-zodiac-virgo__fx-star-2" cx="6" cy="19" r="1.9" />
        <circle className="la-zodiac-virgo__fx-star-3" cx="8.5" cy="3" r="1.7" />
        <circle className="la-zodiac-virgo__fx-star-4" cx="11" cy="19" r="1.5" />
        <circle className="la-zodiac-virgo__fx-star-5" cx="13.5" cy="3" r="2" />
        <circle className="la-zodiac-virgo__fx-star-6" cx="18.5" cy="9" r="1.5" />
        <circle className="la-zodiac-virgo__fx-star-7" cx="16" cy="21" r="2" />
        <circle className="la-zodiac-virgo__fx-star-8" cx="21" cy="21" r="1.4" />
      </g>
    </svg>
  )
}

export default ZodiacVirgoIcon
