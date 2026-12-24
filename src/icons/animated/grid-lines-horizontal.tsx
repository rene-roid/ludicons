import type { SVGProps } from 'react'

export interface GridLinesHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The grid grows: a new line leaves each of the two and moves out by one row, up and down, until four stand evenly spaced;
// they stay for a beat, then the new ones slide back into the lines they came from.
const css = `
.la-grid-lines-horizontal .la-grid-lines-horizontal__fx-top, .la-grid-lines-horizontal .la-grid-lines-horizontal__fx-bottom { opacity: 0; }
.la-grid-lines-horizontal:hover .la-grid-lines-horizontal__fx-top, .la-grid-lines-horizontal.la-on .la-grid-lines-horizontal__fx-top { animation: la-grid-lines-horizontal-top .95s both, la-grid-lines-horizontal-show .95s steps(1, end) both; }
.la-grid-lines-horizontal:hover .la-grid-lines-horizontal__fx-bottom, .la-grid-lines-horizontal.la-on .la-grid-lines-horizontal__fx-bottom { animation: la-grid-lines-horizontal-bottom .95s both, la-grid-lines-horizontal-show .95s steps(1, end) both; }
@keyframes la-grid-lines-horizontal-top {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-horizontal-bottom {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  39%, 61% { transform: translateY(6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-grid-lines-horizontal-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-lines-horizontal .la-grid-lines-horizontal__fx-top, .la-grid-lines-horizontal .la-grid-lines-horizontal__fx-bottom { animation: none !important; } }
`

export function GridLinesHorizontalIcon({ size = 24, animate, className, ...props }: GridLinesHorizontalIconProps) {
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
      className={`la-grid-lines-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path className="la-grid-lines-horizontal__fx-top" d="M3 9h18" />
      <path className="la-grid-lines-horizontal__fx-bottom" d="M3 15h18" />
    </svg>
  )
}

export default GridLinesHorizontalIcon
