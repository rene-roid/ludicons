import { type SVGProps, useId } from 'react'

export interface SummaryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boiled down: one after another the three lines of text are sucked into the pipe on the left, a drop runs down it and
// swells with each line it takes in, and the gist of it all is pushed out through the arrow; then the page fills up again.
const css = `
.la-summary .la-summary__fx-drop { opacity: 0; }
.la-summary:hover .la-summary__line-0, .la-summary.la-on .la-summary__line-0 { animation: la-summary-line-0 1.2s both; }
.la-summary:hover .la-summary__line-1, .la-summary.la-on .la-summary__line-1 { animation: la-summary-line-1 1.2s both; }
.la-summary:hover .la-summary__line-2, .la-summary.la-on .la-summary__line-2 { animation: la-summary-line-2 1.2s both; }
.la-summary:hover .la-summary__fx-drop, .la-summary.la-on .la-summary__fx-drop { animation: la-summary-fx-drop 1.2s both; }
.la-summary:hover .la-summary__head, .la-summary.la-on .la-summary__head { animation: la-summary-head 1.2s both; }
@keyframes la-summary-line-0 {
  0% { transform: none; stroke-dasharray: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { transform: translateX(-15px); stroke-dasharray: none; animation-timing-function: steps(1, end); }
  57.5% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; opacity: 0; animation-timing-function: steps(1, end); }
  58.33% { transform: none; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33%, 100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-summary-line-1 {
  0%, 7.5% { transform: none; stroke-dasharray: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.83% { transform: translateX(-19px); stroke-dasharray: none; animation-timing-function: steps(1, end); }
  65.83% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; opacity: 0; animation-timing-function: steps(1, end); }
  66.67% { transform: none; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.5%, 100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-summary-line-2 {
  0%, 15.83% { transform: none; stroke-dasharray: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33% { transform: translateX(-14px); stroke-dasharray: none; animation-timing-function: steps(1, end); }
  74.17% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; opacity: 0; animation-timing-function: steps(1, end); }
  75% { transform: none; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-summary-fx-drop {
  0% { opacity: 0; stroke-width: 2px; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-width: 2px; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  11.67% { opacity: 1; stroke-width: 3.6px; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.58% { opacity: 1; stroke-width: 4.6px; stroke-dasharray: .001 2; stroke-dashoffset: -.155; animation-timing-function: linear; }
  27.5% { opacity: 1; stroke-width: 6px; stroke-dasharray: .001 2; stroke-dashoffset: -.311; animation-timing-function: ease-in; }
  47.5% { opacity: 1; stroke-width: 6px; stroke-dasharray: .001 2; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67% { opacity: 1; stroke-width: 2px; stroke-dasharray: .001 2; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  56.75%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: .001 2; stroke-dashoffset: -.99; }
}
@keyframes la-summary-head {
  0%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.83% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-summary .la-summary__line-0, .la-summary .la-summary__line-1, .la-summary .la-summary__line-2, .la-summary .la-summary__fx-drop, .la-summary .la-summary__head { animation: none !important; } }
`

export function SummaryIcon({ size = 24, animate, className, ...props }: SummaryIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-summary-page-${uid}`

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
      className={`la-summary${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M3 0h21v24H3z" />
        </clipPath>
      </defs>
      <path d="M3 4v13a2 2 0 0 0 2 2h16" />
      <path className="la-summary__fx-drop" pathLength={1} d="M3 4v13a2 2 0 0 0 2 2h16" />
      <g clipPath={`url(#${pageId})`}>
        <path className="la-summary__line-0" pathLength={1} d="M15 4H7" />
        <path className="la-summary__line-1" pathLength={1} d="M7 9h12" />
        <path className="la-summary__line-2" pathLength={1} d="M7 14h7" />
      </g>
      <path className="la-summary__head" d="m18 16 3 3-3 3" />
    </svg>
  )
}

export default SummaryIcon
