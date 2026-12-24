import { type SVGProps } from 'react'

export interface ZodiacSagittariusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-1 { transform-box: view-box; transform-origin: 21px 3px; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-2 { transform-box: view-box; transform-origin: 15px 3px; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-3 { transform-box: view-box; transform-origin: 21px 9px; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-4 { transform-box: view-box; transform-origin: 3px 21px; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-5 { transform-box: view-box; transform-origin: 9px 9px; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-6 { transform-box: view-box; transform-origin: 15px 15px; }
.la-zodiac-sagittarius .la-zodiac-sagittarius__fx-ink-1, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-ink-2, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-ink-3, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-1, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-2, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-3, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-4, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-5, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-6 { opacity: 0; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__line, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__line { animation: la-zodiac-sagittarius-line 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-ink-1, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-ink-1 { animation: la-zodiac-sagittarius-fx-ink-1 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-ink-2, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-ink-2 { animation: la-zodiac-sagittarius-fx-ink-2 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-ink-3, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-ink-3 { animation: la-zodiac-sagittarius-fx-ink-3 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-star-1, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-star-1 { animation: la-zodiac-sagittarius-fx-star-1 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-star-2, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-star-2 { animation: la-zodiac-sagittarius-fx-star-2 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-star-3, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-star-3 { animation: la-zodiac-sagittarius-fx-star-3 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-star-4, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-star-4 { animation: la-zodiac-sagittarius-fx-star-4 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-star-5, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-star-5 { animation: la-zodiac-sagittarius-fx-star-5 1s both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__fx-star-6, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__fx-star-6 { animation: la-zodiac-sagittarius-fx-star-6 1s both; }
@keyframes la-zodiac-sagittarius-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-sagittarius-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.08; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.08; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  62.06%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-sagittarius-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  55.66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  75.61%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-sagittarius-fx-ink-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  71.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-sagittarius-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 65.06% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.06%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-sagittarius-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 58.66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.66%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-sagittarius-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 78.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-sagittarius-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-sagittarius-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 74.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-sagittarius-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-sagittarius .la-zodiac-sagittarius__line, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-ink-1, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-ink-2, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-ink-3, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-1, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-2, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-3, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-4, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-5, .la-zodiac-sagittarius .la-zodiac-sagittarius__fx-star-6 { animation: none !important; } }
`

export function ZodiacSagittariusIcon({ size = 24, animate, className, ...props }: ZodiacSagittariusIconProps) {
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
      className={`la-zodiac-sagittarius${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-sagittarius__line">
        <path d="M15 3h6v6" />
        <path d="M21 3 3 21" />
        <path d="m9 9 6 6" />
      </g>
      <path className="la-zodiac-sagittarius__fx-ink-1" pathLength={1} d="M21 3 3 21" />
      <path className="la-zodiac-sagittarius__fx-ink-2" pathLength={1} d="M15 3h6v6" />
      <path className="la-zodiac-sagittarius__fx-ink-3" pathLength={1} d="m9 9 6 6" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-sagittarius__fx-star-1" cx="21" cy="3" r="2.1" />
        <circle className="la-zodiac-sagittarius__fx-star-2" cx="15" cy="3" r="1.5" />
        <circle className="la-zodiac-sagittarius__fx-star-3" cx="21" cy="9" r="1.5" />
        <circle className="la-zodiac-sagittarius__fx-star-4" cx="3" cy="21" r="1.9" />
        <circle className="la-zodiac-sagittarius__fx-star-5" cx="9" cy="9" r="1.8" />
        <circle className="la-zodiac-sagittarius__fx-star-6" cx="15" cy="15" r="1.6" />
      </g>
    </svg>
  )
}

export default ZodiacSagittariusIcon
