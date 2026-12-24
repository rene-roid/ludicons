import { type SVGProps } from 'react'

export interface ZodiacLeoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-leo .la-zodiac-leo__fx-star-1 { transform-box: view-box; transform-origin: 4px 16px; }
.la-zodiac-leo .la-zodiac-leo__fx-star-2 { transform-box: view-box; transform-origin: 10px 16px; }
.la-zodiac-leo .la-zodiac-leo__fx-star-3 { transform-box: view-box; transform-origin: 7px 8px; }
.la-zodiac-leo .la-zodiac-leo__fx-star-4 { transform-box: view-box; transform-origin: 12px 3px; }
.la-zodiac-leo .la-zodiac-leo__fx-star-5 { transform-box: view-box; transform-origin: 17px 8px; }
.la-zodiac-leo .la-zodiac-leo__fx-star-6 { transform-box: view-box; transform-origin: 14px 18px; }
.la-zodiac-leo .la-zodiac-leo__fx-star-7 { transform-box: view-box; transform-origin: 20px 18px; }
.la-zodiac-leo .la-zodiac-leo__fx-ink-1, .la-zodiac-leo .la-zodiac-leo__fx-ink-2, .la-zodiac-leo .la-zodiac-leo__fx-star-1, .la-zodiac-leo .la-zodiac-leo__fx-star-2, .la-zodiac-leo .la-zodiac-leo__fx-star-3, .la-zodiac-leo .la-zodiac-leo__fx-star-4, .la-zodiac-leo .la-zodiac-leo__fx-star-5, .la-zodiac-leo .la-zodiac-leo__fx-star-6, .la-zodiac-leo .la-zodiac-leo__fx-star-7 { opacity: 0; }
.la-zodiac-leo:hover .la-zodiac-leo__line, .la-zodiac-leo.la-on .la-zodiac-leo__line { animation: la-zodiac-leo-line 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-ink-1, .la-zodiac-leo.la-on .la-zodiac-leo__fx-ink-1 { animation: la-zodiac-leo-fx-ink-1 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-ink-2, .la-zodiac-leo.la-on .la-zodiac-leo__fx-ink-2 { animation: la-zodiac-leo-fx-ink-2 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-star-1, .la-zodiac-leo.la-on .la-zodiac-leo__fx-star-1 { animation: la-zodiac-leo-fx-star-1 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-star-2, .la-zodiac-leo.la-on .la-zodiac-leo__fx-star-2 { animation: la-zodiac-leo-fx-star-2 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-star-3, .la-zodiac-leo.la-on .la-zodiac-leo__fx-star-3 { animation: la-zodiac-leo-fx-star-3 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-star-4, .la-zodiac-leo.la-on .la-zodiac-leo__fx-star-4 { animation: la-zodiac-leo-fx-star-4 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-star-5, .la-zodiac-leo.la-on .la-zodiac-leo__fx-star-5 { animation: la-zodiac-leo-fx-star-5 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-star-6, .la-zodiac-leo.la-on .la-zodiac-leo__fx-star-6 { animation: la-zodiac-leo-fx-star-6 1s both; }
.la-zodiac-leo:hover .la-zodiac-leo__fx-star-7, .la-zodiac-leo.la-on .la-zodiac-leo__fx-star-7 { animation: la-zodiac-leo-fx-star-7 1s both; }
@keyframes la-zodiac-leo-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-leo-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  56.76%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-leo-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  51.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-leo-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 47.88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.88%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-leo-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-leo-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 61.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.7%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-leo-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 68.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.15%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-leo-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 74.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-leo-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 83.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-leo-fx-star-7 {
  0%, 10.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29.4%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-leo .la-zodiac-leo__line, .la-zodiac-leo .la-zodiac-leo__fx-ink-1, .la-zodiac-leo .la-zodiac-leo__fx-ink-2, .la-zodiac-leo .la-zodiac-leo__fx-star-1, .la-zodiac-leo .la-zodiac-leo__fx-star-2, .la-zodiac-leo .la-zodiac-leo__fx-star-3, .la-zodiac-leo .la-zodiac-leo__fx-star-4, .la-zodiac-leo .la-zodiac-leo__fx-star-5, .la-zodiac-leo .la-zodiac-leo__fx-star-6, .la-zodiac-leo .la-zodiac-leo__fx-star-7 { animation: none !important; } }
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
      <g className="la-zodiac-leo__line">
        <path d="M10 16c0-4-3-4.5-3-8a5 5 0 0 1 10 0c0 3.466-3 6.196-3 10a3 3 0 0 0 6 0" />
        <circle cx="7" cy="16" r="3" />
      </g>
      <circle className="la-zodiac-leo__fx-ink-1" pathLength={1} cx="7" cy="16" r="3" />
      <path className="la-zodiac-leo__fx-ink-2" pathLength={1} d="M10 16c0-4-3-4.5-3-8a5 5 0 0 1 10 0c0 3.466-3 6.196-3 10a3 3 0 0 0 6 0" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-leo__fx-star-1" cx="4" cy="16" r="1.7" />
        <circle className="la-zodiac-leo__fx-star-2" cx="10" cy="16" r="1.4" />
        <circle className="la-zodiac-leo__fx-star-3" cx="7" cy="8" r="1.9" />
        <circle className="la-zodiac-leo__fx-star-4" cx="12" cy="3" r="1.5" />
        <circle className="la-zodiac-leo__fx-star-5" cx="17" cy="8" r="2" />
        <circle className="la-zodiac-leo__fx-star-6" cx="14" cy="18" r="1.5" />
        <circle className="la-zodiac-leo__fx-star-7" cx="20" cy="18" r="1.9" />
      </g>
    </svg>
  )
}

export default ZodiacLeoIcon
