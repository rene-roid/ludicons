import { type SVGProps } from 'react'

export interface ZodiacScorpioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-scorpio .la-zodiac-scorpio__fx-star-1 { transform-box: view-box; transform-origin: 2.5px 3px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-star-2 { transform-box: view-box; transform-origin: 5px 19px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-star-3 { transform-box: view-box; transform-origin: 7.5px 3px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-star-4 { transform-box: view-box; transform-origin: 10px 19px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-star-5 { transform-box: view-box; transform-origin: 12.5px 3px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-star-6 { transform-box: view-box; transform-origin: 15px 17px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-star-7 { transform-box: view-box; transform-origin: 22px 19px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-1, .la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-2, .la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-3, .la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-4, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-1, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-2, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-3, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-4, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-5, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-6, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-7 { opacity: 0; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__line, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__line { animation: la-zodiac-scorpio-line 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-ink-1, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-ink-1 { animation: la-zodiac-scorpio-fx-ink-1 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-ink-2, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-ink-2 { animation: la-zodiac-scorpio-fx-ink-2 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-ink-3, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-ink-3 { animation: la-zodiac-scorpio-fx-ink-3 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-ink-4, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-ink-4 { animation: la-zodiac-scorpio-fx-ink-4 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-star-1, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-star-1 { animation: la-zodiac-scorpio-fx-star-1 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-star-2, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-star-2 { animation: la-zodiac-scorpio-fx-star-2 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-star-3, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-star-3 { animation: la-zodiac-scorpio-fx-star-3 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-star-4, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-star-4 { animation: la-zodiac-scorpio-fx-star-4 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-star-5, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-star-5 { animation: la-zodiac-scorpio-fx-star-5 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-star-6, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-star-6 { animation: la-zodiac-scorpio-fx-star-6 1s both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-star-7, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-star-7 { animation: la-zodiac-scorpio-fx-star-7 1s both; }
@keyframes la-zodiac-scorpio-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-scorpio-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  41.75%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-scorpio-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  39.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  60.23%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-scorpio-fx-ink-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  55.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  85.44%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-scorpio-fx-ink-4 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  78.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-scorpio-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 44.75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.75%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-scorpio-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 42.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.82%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-scorpio-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 59.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.48%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-scorpio-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 58.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.74%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-scorpio-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 70.18% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.18%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-scorpio-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 80.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-scorpio-fx-star-7 {
  0%, 10.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29.4%, 81.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-scorpio .la-zodiac-scorpio__line, .la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-1, .la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-2, .la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-3, .la-zodiac-scorpio .la-zodiac-scorpio__fx-ink-4, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-1, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-2, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-3, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-4, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-5, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-6, .la-zodiac-scorpio .la-zodiac-scorpio__fx-star-7 { animation: none !important; } }
`

export function ZodiacScorpioIcon({ size = 24, animate, className, ...props }: ZodiacScorpioIconProps) {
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
      className={`la-zodiac-scorpio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-scorpio__line">
        <path d="M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3-3" />
        <path d="m22 19-3 3" />
        <path d="M5 19V5.5a1 1 0 0 1 5 0" />
        <path d="M5 5.5A2.5 2.5 0 0 0 2.5 3" />
      </g>
      <path className="la-zodiac-scorpio__fx-ink-1" pathLength={1} d="M5 5.5A2.5 2.5 0 0 0 2.5 3" />
      <path className="la-zodiac-scorpio__fx-ink-2" pathLength={1} d="M5 19V5.5a1 1 0 0 1 5 0" />
      <path className="la-zodiac-scorpio__fx-ink-3" pathLength={1} d="M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3-3" />
      <path className="la-zodiac-scorpio__fx-ink-4" pathLength={1} d="m22 19-3 3" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-scorpio__fx-star-1" cx="2.5" cy="3" r="1.5" />
        <circle className="la-zodiac-scorpio__fx-star-2" cx="5" cy="19" r="1.9" />
        <circle className="la-zodiac-scorpio__fx-star-3" cx="7.5" cy="3" r="1.6" />
        <circle className="la-zodiac-scorpio__fx-star-4" cx="10" cy="19" r="1.6" />
        <circle className="la-zodiac-scorpio__fx-star-5" cx="12.5" cy="3" r="2" />
        <circle className="la-zodiac-scorpio__fx-star-6" cx="15" cy="17" r="1.5" />
        <circle className="la-zodiac-scorpio__fx-star-7" cx="22" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default ZodiacScorpioIcon
