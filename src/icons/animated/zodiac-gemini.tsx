import { type SVGProps } from 'react'

export interface ZodiacGeminiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The constellation: the sign thins out to a fine line and its stars light up along it; then the ink runs from star
// to star and draws the sign again, and each star goes out as it passes. Shared by the whole zodiac.
const css = `
.la-zodiac-gemini .la-zodiac-gemini__fx-star-1 { transform-box: view-box; transform-origin: 4px 3px; }
.la-zodiac-gemini .la-zodiac-gemini__fx-star-2 { transform-box: view-box; transform-origin: 8px 4.52px; }
.la-zodiac-gemini .la-zodiac-gemini__fx-star-3 { transform-box: view-box; transform-origin: 8px 19.47px; }
.la-zodiac-gemini .la-zodiac-gemini__fx-star-4 { transform-box: view-box; transform-origin: 16px 4.52px; }
.la-zodiac-gemini .la-zodiac-gemini__fx-star-5 { transform-box: view-box; transform-origin: 16px 19.47px; }
.la-zodiac-gemini .la-zodiac-gemini__fx-star-6 { transform-box: view-box; transform-origin: 20px 21px; }
.la-zodiac-gemini .la-zodiac-gemini__fx-ink-1, .la-zodiac-gemini .la-zodiac-gemini__fx-ink-2, .la-zodiac-gemini .la-zodiac-gemini__fx-ink-3, .la-zodiac-gemini .la-zodiac-gemini__fx-ink-4, .la-zodiac-gemini .la-zodiac-gemini__fx-star-1, .la-zodiac-gemini .la-zodiac-gemini__fx-star-2, .la-zodiac-gemini .la-zodiac-gemini__fx-star-3, .la-zodiac-gemini .la-zodiac-gemini__fx-star-4, .la-zodiac-gemini .la-zodiac-gemini__fx-star-5, .la-zodiac-gemini .la-zodiac-gemini__fx-star-6 { opacity: 0; }
.la-zodiac-gemini:hover .la-zodiac-gemini__line, .la-zodiac-gemini.la-on .la-zodiac-gemini__line { animation: la-zodiac-gemini-line 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-ink-1, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-ink-1 { animation: la-zodiac-gemini-fx-ink-1 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-ink-2, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-ink-2 { animation: la-zodiac-gemini-fx-ink-2 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-ink-3, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-ink-3 { animation: la-zodiac-gemini-fx-ink-3 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-ink-4, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-ink-4 { animation: la-zodiac-gemini-fx-ink-4 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-star-1, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-star-1 { animation: la-zodiac-gemini-fx-star-1 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-star-2, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-star-2 { animation: la-zodiac-gemini-fx-star-2 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-star-3, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-star-3 { animation: la-zodiac-gemini-fx-star-3 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-star-4, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-star-4 { animation: la-zodiac-gemini-fx-star-4 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-star-5, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-star-5 { animation: la-zodiac-gemini-fx-star-5 1s both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-star-6, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-star-6 { animation: la-zodiac-gemini-fx-star-6 1s both; }
@keyframes la-zodiac-gemini-line {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 92% { stroke-width: .8px; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-width: 2px; }
}
@keyframes la-zodiac-gemini-fx-ink-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  49.88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-gemini-fx-ink-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  46.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  62.16%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-gemini-fx-ink-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  58.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  74.64%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-gemini-fx-ink-4 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  71.12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  88%, 94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-gemini-fx-star-1 {
  0%, 2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  21%, 52.88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.88%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-gemini-fx-star-2 {
  0%, 3.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22.4%, 48.53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.53%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-gemini-fx-star-3 {
  0%, 4.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  23.8%, 65.16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.16%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-gemini-fx-star-4 {
  0%, 6.2% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  25.2%, 40.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.35%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-gemini-fx-star-5 {
  0%, 7.6% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26.6%, 77.64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-zodiac-gemini-fx-star-6 {
  0%, 9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-gemini .la-zodiac-gemini__line, .la-zodiac-gemini .la-zodiac-gemini__fx-ink-1, .la-zodiac-gemini .la-zodiac-gemini__fx-ink-2, .la-zodiac-gemini .la-zodiac-gemini__fx-ink-3, .la-zodiac-gemini .la-zodiac-gemini__fx-ink-4, .la-zodiac-gemini .la-zodiac-gemini__fx-star-1, .la-zodiac-gemini .la-zodiac-gemini__fx-star-2, .la-zodiac-gemini .la-zodiac-gemini__fx-star-3, .la-zodiac-gemini .la-zodiac-gemini__fx-star-4, .la-zodiac-gemini .la-zodiac-gemini__fx-star-5, .la-zodiac-gemini .la-zodiac-gemini__fx-star-6 { animation: none !important; } }
`

export function ZodiacGeminiIcon({ size = 24, animate, className, ...props }: ZodiacGeminiIconProps) {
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
      className={`la-zodiac-gemini${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-gemini__line">
        <path d="M16 4.525v14.948" />
        <path d="M20 3A17 17 0 0 1 4 3" />
        <path d="M4 21a17 17 0 0 1 16 0" />
        <path d="M8 4.525v14.948" />
      </g>
      <path className="la-zodiac-gemini__fx-ink-1" pathLength={1} d="M20 3A17 17 0 0 1 4 3" />
      <path className="la-zodiac-gemini__fx-ink-2" pathLength={1} d="M8 4.525v14.948" />
      <path className="la-zodiac-gemini__fx-ink-3" pathLength={1} d="M16 4.525v14.948" />
      <path className="la-zodiac-gemini__fx-ink-4" pathLength={1} d="M4 21a17 17 0 0 1 16 0" />
      <g fill="currentColor" stroke="none">
        <circle className="la-zodiac-gemini__fx-star-1" cx="4" cy="3" r="1.4" />
        <circle className="la-zodiac-gemini__fx-star-2" cx="8" cy="4.52" r="2" />
        <circle className="la-zodiac-gemini__fx-star-3" cx="8" cy="19.47" r="1.6" />
        <circle className="la-zodiac-gemini__fx-star-4" cx="16" cy="4.52" r="1.6" />
        <circle className="la-zodiac-gemini__fx-star-5" cx="16" cy="19.47" r="2" />
        <circle className="la-zodiac-gemini__fx-star-6" cx="20" cy="21" r="1.4" />
      </g>
    </svg>
  )
}

export default ZodiacGeminiIcon
