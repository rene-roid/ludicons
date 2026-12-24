import { type SVGProps } from 'react'

export interface ZodiacAquariusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-1 { transform-box: view-box; transform-origin: 2px 10px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-2 { transform-box: view-box; transform-origin: 5px 6.04px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-3 { transform-box: view-box; transform-origin: 12px 6.02px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-4 { transform-box: view-box; transform-origin: 15.5px 9.98px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-5 { transform-box: view-box; transform-origin: 22px 10px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-6 { transform-box: view-box; transform-origin: 2px 18px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-7 { transform-box: view-box; transform-origin: 8.5px 17.98px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-8 { transform-box: view-box; transform-origin: 12px 14.02px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-star-9 { transform-box: view-box; transform-origin: 19px 14.04px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-ink-1, .la-zodiac-aquarius .la-zodiac-aquarius__fx-ink-2, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-1, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-2, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-3, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-4, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-5, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-6, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-7, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-8, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-9 { opacity: 0; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__line, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__line { animation: la-zodiac-aquarius-line 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-ink-1, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-ink-1 { animation: la-zodiac-aquarius-fx-ink-1 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-ink-2, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-ink-2 { animation: la-zodiac-aquarius-fx-ink-2 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-1, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-1 { animation: la-zodiac-aquarius-fx-star-1 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-2, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-2 { animation: la-zodiac-aquarius-fx-star-2 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-3, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-3 { animation: la-zodiac-aquarius-fx-star-3 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-4, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-4 { animation: la-zodiac-aquarius-fx-star-4 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-5, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-5 { animation: la-zodiac-aquarius-fx-star-5 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-6, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-6 { animation: la-zodiac-aquarius-fx-star-6 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-7, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-7 { animation: la-zodiac-aquarius-fx-star-7 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-8, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-8 { animation: la-zodiac-aquarius-fx-star-8 1s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-star-9, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-star-9 { animation: la-zodiac-aquarius-fx-star-9 1s both; }
@keyframes la-zodiac-aquarius-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-aquarius-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  63.9%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-aquarius-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  57.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-aquarius-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 40.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.9%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 51.45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.45%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 56.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.73%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 66.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.9%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 60.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.1%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-7 {
  0%, 10.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29.4%, 70.27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.27%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-8 {
  0%, 11.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  30.8%, 75.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aquarius-fx-star-9 {
  0%, 13.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  32.2%, 86.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-aquarius .la-zodiac-aquarius__line, .la-zodiac-aquarius .la-zodiac-aquarius__fx-ink-1, .la-zodiac-aquarius .la-zodiac-aquarius__fx-ink-2, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-1, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-2, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-3, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-4, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-5, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-6, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-7, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-8, .la-zodiac-aquarius .la-zodiac-aquarius__fx-star-9 { animation: none !important; } }
`

export function ZodiacAquariusIcon({ size = 24, animate, className, ...props }: ZodiacAquariusIconProps) {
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
      className={`la-zodiac-aquarius${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-aquarius__line">
        <path d="m2 10 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.096-.001l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 10" />
        <path d="m2 18.002 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.097 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 18.002" />
      </g>
      <path className="la-zodiac-aquarius__fx-ink-1" pathLength={1} d="m2 10 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.096-.001l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 10" />
      <path className="la-zodiac-aquarius__fx-ink-2" pathLength={1} d="m2 18.002 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.097 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 18.002" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-aquarius__fx-star-1" cx="2" cy="10" r="1.6" />
        <circle className="la-zodiac-aquarius__fx-star-2" cx="5" cy="6.04" r="2" />
        <circle className="la-zodiac-aquarius__fx-star-3" cx="12" cy="6.02" r="1.5" />
        <circle className="la-zodiac-aquarius__fx-star-4" cx="15.5" cy="9.98" r="2" />
        <circle className="la-zodiac-aquarius__fx-star-5" cx="22" cy="10" r="1.5" />
        <circle className="la-zodiac-aquarius__fx-star-6" cx="2" cy="18" r="1.4" />
        <circle className="la-zodiac-aquarius__fx-star-7" cx="8.5" cy="17.98" r="2" />
        <circle className="la-zodiac-aquarius__fx-star-8" cx="12" cy="14.02" r="1.5" />
        <circle className="la-zodiac-aquarius__fx-star-9" cx="19" cy="14.04" r="2" />
      </g>
    </svg>
  )
}

export default ZodiacAquariusIcon
