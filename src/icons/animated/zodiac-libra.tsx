import { type SVGProps } from 'react'

export interface ZodiacLibraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-libra .la-zodiac-libra__fx-star-1 { transform-box: view-box; transform-origin: 3px 16px; }
.la-zodiac-libra .la-zodiac-libra__fx-star-2 { transform-box: view-box; transform-origin: 9.95px 15.66px; }
.la-zodiac-libra .la-zodiac-libra__fx-star-3 { transform-box: view-box; transform-origin: 6px 9.97px; }
.la-zodiac-libra .la-zodiac-libra__fx-star-4 { transform-box: view-box; transform-origin: 12px 4px; }
.la-zodiac-libra .la-zodiac-libra__fx-star-5 { transform-box: view-box; transform-origin: 18px 9.97px; }
.la-zodiac-libra .la-zodiac-libra__fx-star-6 { transform-box: view-box; transform-origin: 21px 16px; }
.la-zodiac-libra .la-zodiac-libra__fx-star-7 { transform-box: view-box; transform-origin: 12px 20px; }
.la-zodiac-libra .la-zodiac-libra__fx-ink-1, .la-zodiac-libra .la-zodiac-libra__fx-ink-2, .la-zodiac-libra .la-zodiac-libra__fx-star-1, .la-zodiac-libra .la-zodiac-libra__fx-star-2, .la-zodiac-libra .la-zodiac-libra__fx-star-3, .la-zodiac-libra .la-zodiac-libra__fx-star-4, .la-zodiac-libra .la-zodiac-libra__fx-star-5, .la-zodiac-libra .la-zodiac-libra__fx-star-6, .la-zodiac-libra .la-zodiac-libra__fx-star-7 { opacity: 0; }
.la-zodiac-libra:hover .la-zodiac-libra__line, .la-zodiac-libra.la-on .la-zodiac-libra__line { animation: la-zodiac-libra-line 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-ink-1, .la-zodiac-libra.la-on .la-zodiac-libra__fx-ink-1 { animation: la-zodiac-libra-fx-ink-1 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-ink-2, .la-zodiac-libra.la-on .la-zodiac-libra__fx-ink-2 { animation: la-zodiac-libra-fx-ink-2 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-star-1, .la-zodiac-libra.la-on .la-zodiac-libra__fx-star-1 { animation: la-zodiac-libra-fx-star-1 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-star-2, .la-zodiac-libra.la-on .la-zodiac-libra__fx-star-2 { animation: la-zodiac-libra-fx-star-2 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-star-3, .la-zodiac-libra.la-on .la-zodiac-libra__fx-star-3 { animation: la-zodiac-libra-fx-star-3 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-star-4, .la-zodiac-libra.la-on .la-zodiac-libra__fx-star-4 { animation: la-zodiac-libra-fx-star-4 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-star-5, .la-zodiac-libra.la-on .la-zodiac-libra__fx-star-5 { animation: la-zodiac-libra-fx-star-5 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-star-6, .la-zodiac-libra.la-on .la-zodiac-libra__fx-star-6 { animation: la-zodiac-libra-fx-star-6 1s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-star-7, .la-zodiac-libra.la-on .la-zodiac-libra__fx-star-7 { animation: la-zodiac-libra-fx-star-7 1s both; }
@keyframes la-zodiac-libra-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-libra-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  72.51%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-libra-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  63.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-libra-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-libra-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 41.98% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.98%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-libra-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 48.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.04%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-libra-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 55.75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.75%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-libra-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 63.47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.47%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-libra-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 75.51% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-libra-fx-star-7 {
  0%, 10.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29.4%, 78.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-libra .la-zodiac-libra__line, .la-zodiac-libra .la-zodiac-libra__fx-ink-1, .la-zodiac-libra .la-zodiac-libra__fx-ink-2, .la-zodiac-libra .la-zodiac-libra__fx-star-1, .la-zodiac-libra .la-zodiac-libra__fx-star-2, .la-zodiac-libra .la-zodiac-libra__fx-star-3, .la-zodiac-libra .la-zodiac-libra__fx-star-4, .la-zodiac-libra .la-zodiac-libra__fx-star-5, .la-zodiac-libra .la-zodiac-libra__fx-star-6, .la-zodiac-libra .la-zodiac-libra__fx-star-7 { animation: none !important; } }
`

export function ZodiacLibraIcon({ size = 24, animate, className, ...props }: ZodiacLibraIconProps) {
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
      className={`la-zodiac-libra${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-libra__line">
        <path d="M3 16h6.857c.162-.012.19-.323.038-.38a6 6 0 1 1 4.212 0c-.153.057-.125.368.038.38H21" />
        <path d="M3 20h18" />
      </g>
      <path className="la-zodiac-libra__fx-ink-1" pathLength={1} d="M3 16h6.857c.162-.012.19-.323.038-.38a6 6 0 1 1 4.212 0c-.153.057-.125.368.038.38H21" />
      <path className="la-zodiac-libra__fx-ink-2" pathLength={1} d="M3 20h18" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-libra__fx-star-1" cx="3" cy="16" r="1.8" />
        <circle className="la-zodiac-libra__fx-star-2" cx="9.95" cy="15.66" r="1.4" />
        <circle className="la-zodiac-libra__fx-star-3" cx="6" cy="9.97" r="1.9" />
        <circle className="la-zodiac-libra__fx-star-4" cx="12" cy="4" r="1.5" />
        <circle className="la-zodiac-libra__fx-star-5" cx="18" cy="9.97" r="1.9" />
        <circle className="la-zodiac-libra__fx-star-6" cx="21" cy="16" r="1.6" />
        <circle className="la-zodiac-libra__fx-star-7" cx="12" cy="20" r="1.6" />
      </g>
    </svg>
  )
}

export default ZodiacLibraIcon
