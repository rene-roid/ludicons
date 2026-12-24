import { type SVGProps } from 'react'

export interface ZodiacCapricornIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-capricorn .la-zodiac-capricorn__fx-star-1 { transform-box: view-box; transform-origin: 4px 3px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-star-2 { transform-box: view-box; transform-origin: 7px 19px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-star-3 { transform-box: view-box; transform-origin: 10.5px 3px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-star-4 { transform-box: view-box; transform-origin: 14px 16.56px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-star-5 { transform-box: view-box; transform-origin: 11px 21px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-star-6 { transform-box: view-box; transform-origin: 20px 17px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-ink-1, .la-zodiac-capricorn .la-zodiac-capricorn__fx-ink-2, .la-zodiac-capricorn .la-zodiac-capricorn__fx-ink-3, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-1, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-2, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-3, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-4, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-5, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-6 { opacity: 0; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__line, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__line { animation: la-zodiac-capricorn-line 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-ink-1, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-ink-1 { animation: la-zodiac-capricorn-fx-ink-1 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-ink-2, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-ink-2 { animation: la-zodiac-capricorn-fx-ink-2 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-ink-3, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-ink-3 { animation: la-zodiac-capricorn-fx-ink-3 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-star-1, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-star-1 { animation: la-zodiac-capricorn-fx-star-1 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-star-2, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-star-2 { animation: la-zodiac-capricorn-fx-star-2 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-star-3, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-star-3 { animation: la-zodiac-capricorn-fx-star-3 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-star-4, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-star-4 { animation: la-zodiac-capricorn-fx-star-4 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-star-5, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-star-5 { animation: la-zodiac-capricorn-fx-star-5 1s both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-star-6, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-star-6 { animation: la-zodiac-capricorn-fx-star-6 1s both; }
@keyframes la-zodiac-capricorn-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-capricorn-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  52.8%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-capricorn-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  48.44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  72.98%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-capricorn-fx-ink-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  67.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-capricorn-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 55.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.8%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-capricorn-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-capricorn-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 71.02% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.02%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-capricorn-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 56.99% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.99%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-capricorn-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 51.44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.44%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-capricorn-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 70.58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.58%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-capricorn .la-zodiac-capricorn__line, .la-zodiac-capricorn .la-zodiac-capricorn__fx-ink-1, .la-zodiac-capricorn .la-zodiac-capricorn__fx-ink-2, .la-zodiac-capricorn .la-zodiac-capricorn__fx-ink-3, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-1, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-2, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-3, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-4, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-5, .la-zodiac-capricorn .la-zodiac-capricorn__fx-star-6 { animation: none !important; } }
`

export function ZodiacCapricornIcon({ size = 24, animate, className, ...props }: ZodiacCapricornIconProps) {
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
      <g className="la-zodiac-capricorn__line">
        <path d="M11 21a3 3 0 0 0 3-3V6.5a1 1 0 0 0-7 0" />
        <path d="M7 19V6a3 3 0 0 0-3-3" />
        <circle cx="17" cy="17" r="3" />
      </g>
      <path className="la-zodiac-capricorn__fx-ink-1" pathLength={1} d="M7 19V6a3 3 0 0 0-3-3" />
      <path className="la-zodiac-capricorn__fx-ink-2" pathLength={1} d="M11 21a3 3 0 0 0 3-3V6.5a1 1 0 0 0-7 0" />
      <circle className="la-zodiac-capricorn__fx-ink-3" pathLength={1} cx="17" cy="17" r="3" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-capricorn__fx-star-1" cx="4" cy="3" r="1.6" />
        <circle className="la-zodiac-capricorn__fx-star-2" cx="7" cy="19" r="2" />
        <circle className="la-zodiac-capricorn__fx-star-3" cx="10.5" cy="3" r="1.9" />
        <circle className="la-zodiac-capricorn__fx-star-4" cx="14" cy="16.56" r="2" />
        <circle className="la-zodiac-capricorn__fx-star-5" cx="11" cy="21" r="1.4" />
        <circle className="la-zodiac-capricorn__fx-star-6" cx="20" cy="17" r="1.7" />
      </g>
    </svg>
  )
}

export default ZodiacCapricornIcon
