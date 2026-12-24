import { type SVGProps } from 'react'

export interface ZodiacAriesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-aries .la-zodiac-aries__fx-star-1 { transform-box: view-box; transform-origin: 7px 12px; }
.la-zodiac-aries .la-zodiac-aries__fx-star-2 { transform-box: view-box; transform-origin: 7.51px 3.03px; }
.la-zodiac-aries .la-zodiac-aries__fx-star-3 { transform-box: view-box; transform-origin: 12px 7.5px; }
.la-zodiac-aries .la-zodiac-aries__fx-star-4 { transform-box: view-box; transform-origin: 12px 21px; }
.la-zodiac-aries .la-zodiac-aries__fx-star-5 { transform-box: view-box; transform-origin: 16.49px 3.03px; }
.la-zodiac-aries .la-zodiac-aries__fx-star-6 { transform-box: view-box; transform-origin: 17px 12px; }
.la-zodiac-aries .la-zodiac-aries__fx-ink-1, .la-zodiac-aries .la-zodiac-aries__fx-ink-2, .la-zodiac-aries .la-zodiac-aries__fx-star-1, .la-zodiac-aries .la-zodiac-aries__fx-star-2, .la-zodiac-aries .la-zodiac-aries__fx-star-3, .la-zodiac-aries .la-zodiac-aries__fx-star-4, .la-zodiac-aries .la-zodiac-aries__fx-star-5, .la-zodiac-aries .la-zodiac-aries__fx-star-6 { opacity: 0; }
.la-zodiac-aries:hover .la-zodiac-aries__line, .la-zodiac-aries.la-on .la-zodiac-aries__line { animation: la-zodiac-aries-line 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-ink-1, .la-zodiac-aries.la-on .la-zodiac-aries__fx-ink-1 { animation: la-zodiac-aries-fx-ink-1 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-ink-2, .la-zodiac-aries.la-on .la-zodiac-aries__fx-ink-2 { animation: la-zodiac-aries-fx-ink-2 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-star-1, .la-zodiac-aries.la-on .la-zodiac-aries__fx-star-1 { animation: la-zodiac-aries-fx-star-1 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-star-2, .la-zodiac-aries.la-on .la-zodiac-aries__fx-star-2 { animation: la-zodiac-aries-fx-star-2 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-star-3, .la-zodiac-aries.la-on .la-zodiac-aries__fx-star-3 { animation: la-zodiac-aries-fx-star-3 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-star-4, .la-zodiac-aries.la-on .la-zodiac-aries__fx-star-4 { animation: la-zodiac-aries-fx-star-4 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-star-5, .la-zodiac-aries.la-on .la-zodiac-aries__fx-star-5 { animation: la-zodiac-aries-fx-star-5 1s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-star-6, .la-zodiac-aries.la-on .la-zodiac-aries__fx-star-6 { animation: la-zodiac-aries-fx-star-6 1s both; }
@keyframes la-zodiac-aries-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-aries-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  68.31%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-aries-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  60.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-aries-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aries-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 50.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.1%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aries-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 57.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.35%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aries-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 71.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.31%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aries-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 72.87% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.87%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-aries-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-aries .la-zodiac-aries__line, .la-zodiac-aries .la-zodiac-aries__fx-ink-1, .la-zodiac-aries .la-zodiac-aries__fx-ink-2, .la-zodiac-aries .la-zodiac-aries__fx-star-1, .la-zodiac-aries .la-zodiac-aries__fx-star-2, .la-zodiac-aries .la-zodiac-aries__fx-star-3, .la-zodiac-aries .la-zodiac-aries__fx-star-4, .la-zodiac-aries .la-zodiac-aries__fx-star-5, .la-zodiac-aries .la-zodiac-aries__fx-star-6 { animation: none !important; } }
`

export function ZodiacAriesIcon({ size = 24, animate, className, ...props }: ZodiacAriesIconProps) {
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
      className={`la-zodiac-aries${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-aries__line">
        <path d="M12 7.5a4.5 4.5 0 1 1 5 4.5" />
        <path d="M7 12a4.5 4.5 0 1 1 5-4.5V21" />
      </g>
      <path className="la-zodiac-aries__fx-ink-1" pathLength={1} d="M7 12a4.5 4.5 0 1 1 5-4.5V21" />
      <path className="la-zodiac-aries__fx-ink-2" pathLength={1} d="M12 7.5a4.5 4.5 0 1 1 5 4.5" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-aries__fx-star-1" cx="7" cy="12" r="1.7" />
        <circle className="la-zodiac-aries__fx-star-2" cx="7.51" cy="3.03" r="1.5" />
        <circle className="la-zodiac-aries__fx-star-3" cx="12" cy="7.5" r="2.1" />
        <circle className="la-zodiac-aries__fx-star-4" cx="12" cy="21" r="1.9" />
        <circle className="la-zodiac-aries__fx-star-5" cx="16.49" cy="3.03" r="1.9" />
        <circle className="la-zodiac-aries__fx-star-6" cx="17" cy="12" r="1.5" />
      </g>
    </svg>
  )
}

export default ZodiacAriesIcon
