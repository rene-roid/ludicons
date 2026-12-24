import type { SVGProps } from 'react'

export interface GridLinesVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The grid grows: a new line leaves each of the two and moves out by one column, left and right, until four stand evenly
// spaced; they stay for a beat, then the new ones slide back into the lines they came from.
const css = `
.la-grid-lines-vertical .la-grid-lines-vertical__fx-left, .la-grid-lines-vertical .la-grid-lines-vertical__fx-right { opacity: 0; }
.la-grid-lines-vertical:hover .la-grid-lines-vertical__fx-left, .la-grid-lines-vertical.la-on .la-grid-lines-vertical__fx-left { animation: la-grid-lines-vertical-left .95s both, la-grid-lines-vertical-show .95s steps(1, end) both; }
.la-grid-lines-vertical:hover .la-grid-lines-vertical__fx-right, .la-grid-lines-vertical.la-on .la-grid-lines-vertical__fx-right { animation: la-grid-lines-vertical-right .95s both, la-grid-lines-vertical-show .95s steps(1, end) both; }
@keyframes la-grid-lines-vertical-left {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-vertical-right {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateX(6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-vertical-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-lines-vertical .la-grid-lines-vertical__fx-left, .la-grid-lines-vertical .la-grid-lines-vertical__fx-right { animation: none !important; } }
`

export function GridLinesVerticalIcon({ size = 24, animate, className, ...props }: GridLinesVerticalIconProps) {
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
      className={`la-grid-lines-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M9 3v18" />
      <path d="M15 3v18" />
      <path className="la-grid-lines-vertical__fx-left" d="M9 3v18" />
      <path className="la-grid-lines-vertical__fx-right" d="M15 3v18" />
    </svg>
  )
}

export default GridLinesVerticalIcon
