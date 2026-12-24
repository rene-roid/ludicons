import type { SVGProps } from 'react'

export interface GridLinesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The grid grows: a new line leaves each of the four and moves out by one cell, so the cross becomes a full grid, evenly
// spaced; it stands for a beat, then the new lines slide back into the ones they came from.
const css = `
.la-grid-lines .la-grid-lines__fx-top, .la-grid-lines .la-grid-lines__fx-bottom, .la-grid-lines .la-grid-lines__fx-left, .la-grid-lines .la-grid-lines__fx-right { opacity: 0; }
.la-grid-lines:hover .la-grid-lines__fx-top, .la-grid-lines.la-on .la-grid-lines__fx-top { animation: la-grid-lines-top .95s both, la-grid-lines-show .95s steps(1, end) both; }
.la-grid-lines:hover .la-grid-lines__fx-bottom, .la-grid-lines.la-on .la-grid-lines__fx-bottom { animation: la-grid-lines-bottom .95s both, la-grid-lines-show .95s steps(1, end) both; }
.la-grid-lines:hover .la-grid-lines__fx-left, .la-grid-lines.la-on .la-grid-lines__fx-left { animation: la-grid-lines-left .95s both, la-grid-lines-show .95s steps(1, end) both; }
.la-grid-lines:hover .la-grid-lines__fx-right, .la-grid-lines.la-on .la-grid-lines__fx-right { animation: la-grid-lines-right .95s both, la-grid-lines-show .95s steps(1, end) both; }
@keyframes la-grid-lines-top {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-bottom {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateY(6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-left {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-right {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateX(6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-lines .la-grid-lines__fx-top, .la-grid-lines .la-grid-lines__fx-bottom, .la-grid-lines .la-grid-lines__fx-left, .la-grid-lines .la-grid-lines__fx-right { animation: none !important; } }
`

export function GridLinesIcon({ size = 24, animate, className, ...props }: GridLinesIconProps) {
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
      className={`la-grid-lines${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
      <path className="la-grid-lines__fx-top" d="M3 9h18" />
      <path className="la-grid-lines__fx-bottom" d="M3 15h18" />
      <path className="la-grid-lines__fx-left" d="M9 3v18" />
      <path className="la-grid-lines__fx-right" d="M15 3v18" />
    </svg>
  )
}

export default GridLinesIcon
