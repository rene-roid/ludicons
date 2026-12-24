import { type SVGProps } from 'react'

export interface ZodiacCancerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-cancer .la-zodiac-cancer__fx-star-1 { transform-box: view-box; transform-origin: 3px 9.5px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-star-2 { transform-box: view-box; transform-origin: 10px 9.5px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-star-3 { transform-box: view-box; transform-origin: 18.5px 5px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-star-4 { transform-box: view-box; transform-origin: 21px 14.5px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-star-5 { transform-box: view-box; transform-origin: 14px 14.5px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-star-6 { transform-box: view-box; transform-origin: 5.5px 19px; }
.la-zodiac-cancer .la-zodiac-cancer__fx-ink-1, .la-zodiac-cancer .la-zodiac-cancer__fx-ink-2, .la-zodiac-cancer .la-zodiac-cancer__fx-ink-3, .la-zodiac-cancer .la-zodiac-cancer__fx-ink-4, .la-zodiac-cancer .la-zodiac-cancer__fx-star-1, .la-zodiac-cancer .la-zodiac-cancer__fx-star-2, .la-zodiac-cancer .la-zodiac-cancer__fx-star-3, .la-zodiac-cancer .la-zodiac-cancer__fx-star-4, .la-zodiac-cancer .la-zodiac-cancer__fx-star-5, .la-zodiac-cancer .la-zodiac-cancer__fx-star-6 { opacity: 0; }
.la-zodiac-cancer:hover .la-zodiac-cancer__line, .la-zodiac-cancer.la-on .la-zodiac-cancer__line { animation: la-zodiac-cancer-line 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-ink-1, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-ink-1 { animation: la-zodiac-cancer-fx-ink-1 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-ink-2, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-ink-2 { animation: la-zodiac-cancer-fx-ink-2 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-ink-3, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-ink-3 { animation: la-zodiac-cancer-fx-ink-3 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-ink-4, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-ink-4 { animation: la-zodiac-cancer-fx-ink-4 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-star-1, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-star-1 { animation: la-zodiac-cancer-fx-star-1 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-star-2, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-star-2 { animation: la-zodiac-cancer-fx-star-2 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-star-3, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-star-3 { animation: la-zodiac-cancer-fx-star-3 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-star-4, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-star-4 { animation: la-zodiac-cancer-fx-star-4 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-star-5, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-star-5 { animation: la-zodiac-cancer-fx-star-5 1s both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__fx-star-6, .la-zodiac-cancer.la-on .la-zodiac-cancer__fx-star-6 { animation: la-zodiac-cancer-fx-star-6 1s both; }
@keyframes la-zodiac-cancer-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-cancer-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  50.07%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-cancer-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  46.31% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  62.25%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-cancer-fx-ink-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  58.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  75.82%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-cancer-fx-ink-4 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  72.06% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-cancer-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 44.53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.53%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-cancer-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-cancer-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 65.25% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.25%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-cancer-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 61.75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.75%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-cancer-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 70.28% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.28%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-cancer-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-cancer .la-zodiac-cancer__line, .la-zodiac-cancer .la-zodiac-cancer__fx-ink-1, .la-zodiac-cancer .la-zodiac-cancer__fx-ink-2, .la-zodiac-cancer .la-zodiac-cancer__fx-ink-3, .la-zodiac-cancer .la-zodiac-cancer__fx-ink-4, .la-zodiac-cancer .la-zodiac-cancer__fx-star-1, .la-zodiac-cancer .la-zodiac-cancer__fx-star-2, .la-zodiac-cancer .la-zodiac-cancer__fx-star-3, .la-zodiac-cancer .la-zodiac-cancer__fx-star-4, .la-zodiac-cancer .la-zodiac-cancer__fx-star-5, .la-zodiac-cancer .la-zodiac-cancer__fx-star-6 { animation: none !important; } }
`

export function ZodiacCancerIcon({ size = 24, animate, className, ...props }: ZodiacCancerIconProps) {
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
      className={`la-zodiac-cancer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-cancer__line">
        <path d="M21 14.5A9 6.5 0 0 1 5.5 19" />
        <path d="M3 9.5A9 6.5 0 0 1 18.5 5" />
        <circle cx="17.5" cy="14.5" r="3.5" />
        <circle cx="6.5" cy="9.5" r="3.5" />
      </g>
      <circle className="la-zodiac-cancer__fx-ink-1" pathLength={1} cx="6.5" cy="9.5" r="3.5" />
      <path className="la-zodiac-cancer__fx-ink-2" pathLength={1} d="M3 9.5A9 6.5 0 0 1 18.5 5" />
      <circle className="la-zodiac-cancer__fx-ink-3" pathLength={1} cx="17.5" cy="14.5" r="3.5" />
      <path className="la-zodiac-cancer__fx-ink-4" pathLength={1} d="M21 14.5A9 6.5 0 0 1 5.5 19" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-cancer__fx-star-1" cx="3" cy="9.5" r="1.9" />
        <circle className="la-zodiac-cancer__fx-star-2" cx="10" cy="9.5" r="1.4" />
        <circle className="la-zodiac-cancer__fx-star-3" cx="18.5" cy="5" r="1.9" />
        <circle className="la-zodiac-cancer__fx-star-4" cx="21" cy="14.5" r="1.9" />
        <circle className="la-zodiac-cancer__fx-star-5" cx="14" cy="14.5" r="1.4" />
        <circle className="la-zodiac-cancer__fx-star-6" cx="5.5" cy="19" r="1.9" />
      </g>
    </svg>
  )
}

export default ZodiacCancerIcon
