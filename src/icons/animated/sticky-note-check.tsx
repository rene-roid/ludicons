import type { SVGProps } from 'react'

export interface StickyNoteCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Done: the tick is drawn back to its short stroke while two lines are written on the note, then it is flicked out
// with force, the note dips under it, and the lines run out.
const css = `
.la-sticky-note-check__fx-line-1, .la-sticky-note-check__fx-line-2 { opacity: 0; }
.la-sticky-note-check:hover .la-sticky-note-check__note, .la-sticky-note-check.la-on .la-sticky-note-check__note { animation: la-sticky-note-check-note .95s both; }
.la-sticky-note-check:hover .la-sticky-note-check__tick, .la-sticky-note-check.la-on .la-sticky-note-check__tick { animation: la-sticky-note-check-tick .95s both; }
.la-sticky-note-check:hover .la-sticky-note-check__fx-line-1, .la-sticky-note-check.la-on .la-sticky-note-check__fx-line-1 { animation: la-sticky-note-check-fx-line-1 .95s both, la-sticky-note-check-fx-line-1-show .95s steps(1, end) both; }
.la-sticky-note-check:hover .la-sticky-note-check__fx-line-2, .la-sticky-note-check.la-on .la-sticky-note-check__fx-line-2 { animation: la-sticky-note-check-fx-line-2 .95s both, la-sticky-note-check-fx-line-2-show .95s steps(1, end) both; }
@keyframes la-sticky-note-check-note {
  0%, 47.368% { transform: none; animation-timing-function: steps(1, end); }
  47.474%, 53.684% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70.526%, 100% { transform: none; }
}
@keyframes la-sticky-note-check-tick {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  15.789%, 40% { stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.368%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-check-fx-line-1 {
  0%, 10.526% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24.211%, 67.368% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  84.211%, 100% { stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@keyframes la-sticky-note-check-fx-line-1-show {
  0% { opacity: 0; }
  10.526% { opacity: 1; }
  84.211%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-check-fx-line-2 {
  0%, 21.053% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  34.737%, 74.737% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  91.579%, 100% { stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@keyframes la-sticky-note-check-fx-line-2-show {
  0% { opacity: 0; }
  21.053% { opacity: 1; }
  91.579%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-check .la-sticky-note-check__note, .la-sticky-note-check .la-sticky-note-check__tick, .la-sticky-note-check .la-sticky-note-check__fx-line-1, .la-sticky-note-check .la-sticky-note-check__fx-line-2 { animation: none !important; } }
`

export function StickyNoteCheckIcon({ size = 24, animate, className, ...props }: StickyNoteCheckIconProps) {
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
      className={`la-sticky-note-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-check__note">
        <path d="M21 13V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.5" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
        <path className="la-sticky-note-check__fx-line-1" pathLength={1} d="M7.5 12.5H14" />
        <path className="la-sticky-note-check__fx-line-2" pathLength={1} d="M7.5 16.5h3.5" />
      </g>
      <path className="la-sticky-note-check__tick" pathLength={1} d="m15 19 2 2 4-4" />
    </svg>
  )
}

export default StickyNoteCheckIcon
