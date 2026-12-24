import { type SVGProps } from 'react'

export interface ZodiacPiscesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-pisces .la-zodiac-pisces__fx-star-1 { transform-box: view-box; transform-origin: 5px 3px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-star-2 { transform-box: view-box; transform-origin: 8px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-star-3 { transform-box: view-box; transform-origin: 5px 21px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-star-4 { transform-box: view-box; transform-origin: 16px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-star-5 { transform-box: view-box; transform-origin: 19px 3px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-star-6 { transform-box: view-box; transform-origin: 19px 21px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-ink-1, .la-zodiac-pisces .la-zodiac-pisces__fx-ink-2, .la-zodiac-pisces .la-zodiac-pisces__fx-ink-3, .la-zodiac-pisces .la-zodiac-pisces__fx-star-1, .la-zodiac-pisces .la-zodiac-pisces__fx-star-2, .la-zodiac-pisces .la-zodiac-pisces__fx-star-3, .la-zodiac-pisces .la-zodiac-pisces__fx-star-4, .la-zodiac-pisces .la-zodiac-pisces__fx-star-5, .la-zodiac-pisces .la-zodiac-pisces__fx-star-6 { opacity: 0; }
.la-zodiac-pisces:hover .la-zodiac-pisces__line, .la-zodiac-pisces.la-on .la-zodiac-pisces__line { animation: la-zodiac-pisces-line 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-ink-1, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-ink-1 { animation: la-zodiac-pisces-fx-ink-1 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-ink-2, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-ink-2 { animation: la-zodiac-pisces-fx-ink-2 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-ink-3, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-ink-3 { animation: la-zodiac-pisces-fx-ink-3 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-star-1, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-star-1 { animation: la-zodiac-pisces-fx-star-1 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-star-2, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-star-2 { animation: la-zodiac-pisces-fx-star-2 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-star-3, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-star-3 { animation: la-zodiac-pisces-fx-star-3 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-star-4, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-star-4 { animation: la-zodiac-pisces-fx-star-4 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-star-5, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-star-5 { animation: la-zodiac-pisces-fx-star-5 1s both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-star-6, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-star-6 { animation: la-zodiac-pisces-fx-star-6 1s both; }
@keyframes la-zodiac-pisces-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-pisces-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  55.09%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-pisces-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  50.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  70.34%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-pisces-fx-ink-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  65.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-pisces-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-pisces-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 47.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.04%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-pisces-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 58.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.09%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-pisces-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 58.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.26%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-pisces-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-pisces-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 68.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.91%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-pisces .la-zodiac-pisces__line, .la-zodiac-pisces .la-zodiac-pisces__fx-ink-1, .la-zodiac-pisces .la-zodiac-pisces__fx-ink-2, .la-zodiac-pisces .la-zodiac-pisces__fx-ink-3, .la-zodiac-pisces .la-zodiac-pisces__fx-star-1, .la-zodiac-pisces .la-zodiac-pisces__fx-star-2, .la-zodiac-pisces .la-zodiac-pisces__fx-star-3, .la-zodiac-pisces .la-zodiac-pisces__fx-star-4, .la-zodiac-pisces .la-zodiac-pisces__fx-star-5, .la-zodiac-pisces .la-zodiac-pisces__fx-star-6 { animation: none !important; } }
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
      <g className="la-zodiac-pisces__line">
        <path d="M19 21a15 15 0 0 1 0-18" />
        <path d="M20 12H4" />
        <path d="M5 3a15 15 0 0 1 0 18" />
      </g>
      <path className="la-zodiac-pisces__fx-ink-1" pathLength={1} d="M5 3a15 15 0 0 1 0 18" />
      <path className="la-zodiac-pisces__fx-ink-2" pathLength={1} d="M20 12H4" />
      <path className="la-zodiac-pisces__fx-ink-3" pathLength={1} d="M19 21a15 15 0 0 1 0-18" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-pisces__fx-star-1" cx="5" cy="3" r="1.8" />
        <circle className="la-zodiac-pisces__fx-star-2" cx="8" cy="12" r="2" />
        <circle className="la-zodiac-pisces__fx-star-3" cx="5" cy="21" r="1.5" />
        <circle className="la-zodiac-pisces__fx-star-4" cx="16" cy="12" r="1.6" />
        <circle className="la-zodiac-pisces__fx-star-5" cx="19" cy="3" r="1.5" />
        <circle className="la-zodiac-pisces__fx-star-6" cx="19" cy="21" r="1.9" />
      </g>
    </svg>
  )
}

export default ZodiacPiscesIcon
