import type { SVGProps } from 'react'

export interface PilcrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The paragraph mark set in type: its stems reel up and its bowl fills with ink, solid as printers cut it, then
// the two stems strike down bold, one and two, and the ink runs back out.
const css = `
.la-pilcrow .la-pilcrow__fx-ink { opacity: 0; }
.la-pilcrow .la-pilcrow__fx-ink { transform-box: view-box; transform-origin: 13px 8.5px; }
.la-pilcrow:hover .la-pilcrow__fx-ink, .la-pilcrow.la-on .la-pilcrow__fx-ink { animation: la-pilcrow-ink 1s both; }
.la-pilcrow:hover .la-pilcrow__stem1, .la-pilcrow.la-on .la-pilcrow__stem1 { animation: la-pilcrow-stem1 1s both; }
.la-pilcrow:hover .la-pilcrow__stem2, .la-pilcrow.la-on .la-pilcrow__stem2 { animation: la-pilcrow-stem2 1s both; }
@keyframes la-pilcrow-ink {
  0% { opacity: 0; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92% { opacity: 1; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  92.4%, 100% { opacity: 0; transform: scaleX(.1); }
}
@keyframes la-pilcrow-stem1 {
  0% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16% { stroke-width: 2; stroke-dasharray: .56 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  24% { stroke-width: 2.8; stroke-dasharray: .56 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 76% { stroke-width: 2.8; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-pilcrow-stem2 {
  0% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16% { stroke-width: 2; stroke-dasharray: .28 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  36% { stroke-width: 2.8; stroke-dasharray: .28 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 76% { stroke-width: 2.8; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow .la-pilcrow__fx-ink, .la-pilcrow .la-pilcrow__stem1, .la-pilcrow .la-pilcrow__stem2 { animation: none !important; } }
`

export function PilcrowIcon({ size = 24, animate, className, ...props }: PilcrowIconProps) {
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
      className={`la-pilcrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pilcrow__fx-ink" fill="currentColor" stroke="none" d="M13 4H9.5a4.5 4.5 0 0 0 0 9H13z" />
      <path className="la-pilcrow__stem1" pathLength={1} d="M13 4v16" />
      <path className="la-pilcrow__stem2" pathLength={1} d="M17 4v16" />
      <path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13" />
    </svg>
  )
}

export default PilcrowIcon
