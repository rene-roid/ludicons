import { type SVGProps } from 'react'

export interface ZodiacOphiuchusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-1 { transform-box: view-box; transform-origin: 3px 10px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-2 { transform-box: view-box; transform-origin: 12px 10px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-3 { transform-box: view-box; transform-origin: 21px 10px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-4 { transform-box: view-box; transform-origin: 6px 3px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-5 { transform-box: view-box; transform-origin: 12px 21px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-6 { transform-box: view-box; transform-origin: 18px 15px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-7 { transform-box: view-box; transform-origin: 18px 3px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-ink-1, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-ink-2, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-1, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-2, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-3, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-4, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-5, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-6, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-7 { opacity: 0; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__line, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__line { animation: la-zodiac-ophiuchus-line 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-ink-1, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-ink-1 { animation: la-zodiac-ophiuchus-fx-ink-1 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-ink-2, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-ink-2 { animation: la-zodiac-ophiuchus-fx-ink-2 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-star-1, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-star-1 { animation: la-zodiac-ophiuchus-fx-star-1 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-star-2, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-star-2 { animation: la-zodiac-ophiuchus-fx-star-2 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-star-3, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-star-3 { animation: la-zodiac-ophiuchus-fx-star-3 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-star-4, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-star-4 { animation: la-zodiac-ophiuchus-fx-star-4 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-star-5, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-star-5 { animation: la-zodiac-ophiuchus-fx-star-5 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-star-6, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-star-6 { animation: la-zodiac-ophiuchus-fx-star-6 1s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-star-7, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-star-7 { animation: la-zodiac-ophiuchus-fx-star-7 1s both; }
@keyframes la-zodiac-ophiuchus-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-ophiuchus-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  57.63%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-ophiuchus-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  52.21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-ophiuchus-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-ophiuchus-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 48.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.31%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-ophiuchus-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 60.63% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.63%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-ophiuchus-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 55.21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.21%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-ophiuchus-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 73.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.1%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-ophiuchus-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 80.98% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-ophiuchus-fx-star-7 {
  0%, 10.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29.4%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-ophiuchus .la-zodiac-ophiuchus__line, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-ink-1, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-ink-2, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-1, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-2, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-3, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-4, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-5, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-6, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-star-7 { animation: none !important; } }
`

export function ZodiacOphiuchusIcon({ size = 24, animate, className, ...props }: ZodiacOphiuchusIconProps) {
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
      className={`la-zodiac-ophiuchus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-ophiuchus__line">
        <path d="M3 10a6.06 6.06 0 0 1 9 0 6.06 6.06 0 0 0 9 0" />
        <path d="M6 3v12a6 6 0 0 0 12 0V3" />
      </g>
      <path className="la-zodiac-ophiuchus__fx-ink-1" pathLength={1} d="M3 10a6.06 6.06 0 0 1 9 0 6.06 6.06 0 0 0 9 0" />
      <path className="la-zodiac-ophiuchus__fx-ink-2" pathLength={1} d="M6 3v12a6 6 0 0 0 12 0V3" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-ophiuchus__fx-star-1" cx="3" cy="10" r="1.6" />
        <circle className="la-zodiac-ophiuchus__fx-star-2" cx="12" cy="10" r="2" />
        <circle className="la-zodiac-ophiuchus__fx-star-3" cx="21" cy="10" r="1.5" />
        <circle className="la-zodiac-ophiuchus__fx-star-4" cx="6" cy="3" r="1.9" />
        <circle className="la-zodiac-ophiuchus__fx-star-5" cx="12" cy="21" r="2" />
        <circle className="la-zodiac-ophiuchus__fx-star-6" cx="18" cy="15" r="1.4" />
        <circle className="la-zodiac-ophiuchus__fx-star-7" cx="18" cy="3" r="1.7" />
      </g>
    </svg>
  )
}

export default ZodiacOphiuchusIcon
