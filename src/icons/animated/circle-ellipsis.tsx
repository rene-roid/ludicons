import type { SVGProps } from 'react'

export interface CircleEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More options: the three dots swing round until they stand in a column, and a menu opens out of them, every dot
// running out into a line; one entry is picked, then the menu folds up into dots again and they swing on round to
// where they were.
const css = `
.la-circle-ellipsis .la-circle-ellipsis__dots { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-ellipsis .la-circle-ellipsis__fx-line-0, .la-circle-ellipsis .la-circle-ellipsis__fx-line-1, .la-circle-ellipsis .la-circle-ellipsis__fx-line-2 { opacity: 0; }
.la-circle-ellipsis .la-circle-ellipsis__fx-pick { opacity: 0; }
.la-circle-ellipsis:hover .la-circle-ellipsis__dots, .la-circle-ellipsis.la-on .la-circle-ellipsis__dots { animation: la-circle-ellipsis-swing 1.1s both; }
.la-circle-ellipsis:hover .la-circle-ellipsis__fx-line-0, .la-circle-ellipsis.la-on .la-circle-ellipsis__fx-line-0 { animation: la-circle-ellipsis-line-0 1.1s both, la-circle-ellipsis-line-0-show 1.1s both; }
.la-circle-ellipsis:hover .la-circle-ellipsis__fx-line-1, .la-circle-ellipsis.la-on .la-circle-ellipsis__fx-line-1 { animation: la-circle-ellipsis-line-1 1.1s both, la-circle-ellipsis-line-0-show 1.1s both; }
.la-circle-ellipsis:hover .la-circle-ellipsis__fx-line-2, .la-circle-ellipsis.la-on .la-circle-ellipsis__fx-line-2 { animation: la-circle-ellipsis-line-2 1.1s both, la-circle-ellipsis-line-0-show 1.1s both; }
.la-circle-ellipsis:hover .la-circle-ellipsis__fx-pick, .la-circle-ellipsis.la-on .la-circle-ellipsis__fx-pick { animation: la-circle-ellipsis-pick-show 1.1s both; }
@keyframes la-circle-ellipsis-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.22% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  23.48% { transform: rotate(90deg); animation-timing-function: linear; }
  70.43% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92.17% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  92.35%, 100% { transform: none; }
}
@keyframes la-circle-ellipsis-line-0 {
  0% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.74% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  59.13% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69.57%, 100% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; }
}
@keyframes la-circle-ellipsis-line-1 {
  0% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  25.65% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.7% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  63.04% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.48%, 100% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; }
}
@keyframes la-circle-ellipsis-line-2 {
  0% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  29.57% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.61% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  66.96% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.48%, 100% { stroke-dasharray: 0.02 3; stroke-dashoffset: 0; }
}
@keyframes la-circle-ellipsis-line-0-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; animation-timing-function: steps(1, end); }
  73.04%, 100% { opacity: 0; }
}
@keyframes la-circle-ellipsis-pick-show {
  0% { opacity: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  38.7% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.04% { opacity: 1; stroke-width: 2px; animation-timing-function: steps(1, end); }
  63.14%, 100% { opacity: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-ellipsis .la-circle-ellipsis__dots, .la-circle-ellipsis .la-circle-ellipsis__fx-line-0, .la-circle-ellipsis .la-circle-ellipsis__fx-line-1, .la-circle-ellipsis .la-circle-ellipsis__fx-line-2, .la-circle-ellipsis .la-circle-ellipsis__fx-pick { animation: none !important; } }
`

export function CircleEllipsisIcon({ size = 24, animate, className, ...props }: CircleEllipsisIconProps) {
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
      className={`la-circle-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-ellipsis__dots">
        <path d="M17 12h.01" />
        <path className="la-circle-ellipsis__fx-line-2" pathLength={1} d="M17 12V7.8" />
        <path className="la-circle-ellipsis__fx-line-2" pathLength={1} d="M17 12V16.2" />
        <path d="M12 12h.01" />
        <path className="la-circle-ellipsis__fx-line-1" pathLength={1} d="M12 12V6.4" />
        <path className="la-circle-ellipsis__fx-line-1" pathLength={1} d="M12 12V17.6" />
        <path d="M7 12h.01" />
        <path className="la-circle-ellipsis__fx-line-0" pathLength={1} d="M7 12V7.8" />
        <path className="la-circle-ellipsis__fx-line-0" pathLength={1} d="M7 12V16.2" />
        <path className="la-circle-ellipsis__fx-pick" strokeWidth={4.4} d="M12 6.8V17.2" />
      </g>
    </svg>
  )
}

export default CircleEllipsisIcon
