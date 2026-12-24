import { type SVGProps } from 'react'

export interface ZodiacTaurusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-taurus .la-zodiac-taurus__fx-star-1 { transform-box: view-box; transform-origin: 6px 3px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-star-2 { transform-box: view-box; transform-origin: 18px 3px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-star-3 { transform-box: view-box; transform-origin: 12px 9px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-star-4 { transform-box: view-box; transform-origin: 6px 15px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-star-5 { transform-box: view-box; transform-origin: 18px 15px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-star-6 { transform-box: view-box; transform-origin: 12px 21px; }
.la-zodiac-taurus .la-zodiac-taurus__fx-ink-1, .la-zodiac-taurus .la-zodiac-taurus__fx-ink-2, .la-zodiac-taurus .la-zodiac-taurus__fx-star-1, .la-zodiac-taurus .la-zodiac-taurus__fx-star-2, .la-zodiac-taurus .la-zodiac-taurus__fx-star-3, .la-zodiac-taurus .la-zodiac-taurus__fx-star-4, .la-zodiac-taurus .la-zodiac-taurus__fx-star-5, .la-zodiac-taurus .la-zodiac-taurus__fx-star-6 { opacity: 0; }
.la-zodiac-taurus:hover .la-zodiac-taurus__line, .la-zodiac-taurus.la-on .la-zodiac-taurus__line { animation: la-zodiac-taurus-line 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-ink-1, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-ink-1 { animation: la-zodiac-taurus-fx-ink-1 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-ink-2, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-ink-2 { animation: la-zodiac-taurus-fx-ink-2 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-star-1, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-star-1 { animation: la-zodiac-taurus-fx-star-1 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-star-2, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-star-2 { animation: la-zodiac-taurus-fx-star-2 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-star-3, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-star-3 { animation: la-zodiac-taurus-fx-star-3 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-star-4, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-star-4 { animation: la-zodiac-taurus-fx-star-4 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-star-5, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-star-5 { animation: la-zodiac-taurus-fx-star-5 1s both; }
.la-zodiac-taurus:hover .la-zodiac-taurus__fx-star-6, .la-zodiac-taurus.la-on .la-zodiac-taurus__fx-star-6 { animation: la-zodiac-taurus-fx-star-6 1s both; }
@keyframes la-zodiac-taurus-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-taurus-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  58.07%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-taurus-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  52.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-taurus-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 61.07% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.07%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-taurus-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-taurus-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 48.53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.53%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-taurus-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 73.28% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.28%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-taurus-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 55.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.55%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-taurus-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 64.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.41%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-taurus .la-zodiac-taurus__line, .la-zodiac-taurus .la-zodiac-taurus__fx-ink-1, .la-zodiac-taurus .la-zodiac-taurus__fx-ink-2, .la-zodiac-taurus .la-zodiac-taurus__fx-star-1, .la-zodiac-taurus .la-zodiac-taurus__fx-star-2, .la-zodiac-taurus .la-zodiac-taurus__fx-star-3, .la-zodiac-taurus .la-zodiac-taurus__fx-star-4, .la-zodiac-taurus .la-zodiac-taurus__fx-star-5, .la-zodiac-taurus .la-zodiac-taurus__fx-star-6 { animation: none !important; } }
`

export function ZodiacTaurusIcon({ size = 24, animate, className, ...props }: ZodiacTaurusIconProps) {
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
      className={`la-zodiac-taurus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-taurus__line">
        <circle cx="12" cy="15" r="6" />
        <path d="M18 3A6 6 0 0 1 6 3" />
      </g>
      <path className="la-zodiac-taurus__fx-ink-1" pathLength={1} d="M18 3A6 6 0 0 1 6 3" />
      <circle className="la-zodiac-taurus__fx-ink-2" pathLength={1} cx="12" cy="15" r="6" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-taurus__fx-star-1" cx="6" cy="3" r="1.9" />
        <circle className="la-zodiac-taurus__fx-star-2" cx="18" cy="3" r="1.6" />
        <circle className="la-zodiac-taurus__fx-star-3" cx="12" cy="9" r="2" />
        <circle className="la-zodiac-taurus__fx-star-4" cx="6" cy="15" r="1.5" />
        <circle className="la-zodiac-taurus__fx-star-5" cx="18" cy="15" r="1.9" />
        <circle className="la-zodiac-taurus__fx-star-6" cx="12" cy="21" r="1.6" />
      </g>
    </svg>
  )
}

export default ZodiacTaurusIcon
